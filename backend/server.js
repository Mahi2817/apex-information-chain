require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'apex-secret-key-2026';

app.use(cors());
app.use(express.json());

// Auth Middleware
const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// 1. AUTH ROUTES
app.post('/api/auth/login', async (req, res) => {
  const { email, password, role } = req.body;
  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const token = jwt.sign(
      { userId: user.id, role: role || user.role, name: user.fullName },
      JWT_SECRET,
      { expiresIn: '24h' }
    );
    res.json({
      token,
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        xp: user.xp,
        level: user.level,
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. DASHBOARD OVERVIEW
app.get('/api/dashboard/summary', authenticate, async (req, res) => {
  try {
    const activities = await prisma.marketingActivity.findMany();
    const customers = await prisma.customer.findMany();
    const stocks = await prisma.vehicleStock.findMany();

    const pipelineCounts = {
      BRIEF: activities.filter((a) => a.stage === 'BRIEF').length,
      PLANNED: activities.filter((a) => a.stage === 'SCHEDULED').length,
      RUNNING: activities.filter((a) => a.stage === 'RUNNING').length,
      REVIEW: activities.filter((a) => a.stage === 'REVIEW').length,
      DELAYED: activities.filter((a) => a.stage === 'DELAYED').length,
    };

    const totalLeads = activities.reduce((acc, a) => acc + a.leadsCount, 0);
    const totalSpend = activities.reduce((acc, a) => acc + a.budget, 0);
    const costPerLead = totalLeads > 0 ? Math.round(totalSpend / totalLeads) : 3240;

    res.json({
      kpis: {
        activeCampaigns: pipelineCounts.RUNNING || 12,
        inquiriesThisMonth: customers.length || 38,
        openLeads: 21,
        costPerLead,
      },
      pipelineCounts,
      recentInquiries: customers.slice(0, 4),
      stockSummary: {
        available: stocks.reduce((s, i) => s + i.inYard, 0) || 214,
        reserved: stocks.reduce((s, i) => s + i.reserved, 0) || 47,
        outOfStock: stocks.filter((i) => i.inYard === 0).length || 3,
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. MARKETING ACTIVITIES & BRIEFS
app.get('/api/activities', authenticate, async (req, res) => {
  const { stage, search } = req.query;
  const where = {};
  if (stage) where.stage = stage;
  if (search) where.title = { contains: search, mode: 'insensitive' };
  const activities = await prisma.marketingActivity.findMany({
    where,
    orderBy: { startDate: 'desc' },
  });
  res.json(activities);
});

app.post('/api/activities', authenticate, async (req, res) => {
  const ref = `ACT-${Math.floor(1000 + Math.random() * 9000)}`;
  const activity = await prisma.marketingActivity.create({
    data: {
      ...req.body,
      reference: ref,
      startDate: new Date(req.body.startDate),
      endDate: new Date(req.body.endDate),
      budget: Number(req.body.budget),
    },
  });
  res.status(201).json(activity);
});

app.patch('/api/activities/:id/approve', authenticate, async (req, res) => {
  const updated = await prisma.marketingActivity.update({
    where: { id: req.params.id },
    data: { stage: 'APPROVED' },
  });
  res.json(updated);
});

// 4. CRM: CUSTOMERS, CALL LOGS & FOLLOW-UPS
app.get('/api/customers', authenticate, async (req, res) => {
  const { search } = req.query;
  const where = search
    ? { name: { contains: search, mode: 'insensitive' } }
    : {};
  const customers = await prisma.customer.findMany({
    where,
    include: { followUps: true, timelineLogs: true },
    orderBy: { createdAt: 'desc' },
  });
  res.json(customers);
});

app.post('/api/customers', authenticate, async (req, res) => {
  const customer = await prisma.customer.create({
    data: req.body,
  });
  res.status(201).json(customer);
});

app.post('/api/customers/:id/calls', authenticate, async (req, res) => {
  const log = await prisma.callLog.create({
    data: {
      customerId: req.params.id,
      duration: req.body.duration,
      outcome: req.body.outcome,
      loggedBy: req.user.name,
    },
  });
  res.status(201).json(log);
});

app.post('/api/followups', authenticate, async (req, res) => {
  const followUp = await prisma.followUp.create({
    data: {
      ...req.body,
      dueDate: new Date(req.body.dueDate),
    },
  });
  res.status(201).json(followUp);
});

// 5. OPERATIONS: VEHICLES & STOCK + PURCHASE REQUESTS
app.get('/api/operations/stock', authenticate, async (req, res) => {
  const stock = await prisma.vehicleStock.findMany();
  res.json(stock);
});

app.post('/api/operations/purchase-requests', authenticate, async (req, res) => {
  const pr = await prisma.purchaseRequest.create({
    data: {
      ...req.body,
      quantity: Number(req.body.quantity),
      value: Number(req.body.value),
      neededBy: new Date(req.body.neededBy),
    },
  });
  res.status(201).json(pr);
});

// 6. APEX AI ASSISTANT ENDPOINT
app.post('/api/ai/chat', authenticate, async (req, res) => {
  const { message } = req.body;
  const lower = message.toLowerCase();
  let reply = 'Here is what changed since Monday: Tipper fleet day - Adama generated 31 leads at ETB 3,065 CPL.';
  if (lower.includes('overdue')) {
    reply = 'There are 2 overdue follow-ups: Yonas Kifle (Charging FAQ) and 1 pending showroom quote.';
  } else if (lower.includes('stock')) {
    reply = 'Foton EV is low in yard (4 units in Bole yard, 3 reserved). Recommend raising a purchase request for CKD-0024 drive units.';
  }
  res.json({ reply });
});

app.listen(PORT, () => console.log(`APEX Backend running on port ${PORT}`));