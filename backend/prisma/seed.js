const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function seedUsers(prisma) {
  const passwordHash = await bcrypt.hash('ApexPass123!', 10);

  const manager = await prisma.user.upsert({
    where: { email: 'manager@foton-apex.local' },
    update: {
      fullName: 'Dawit Bekele',
      password: passwordHash,
      role: 'MARKETING',
    },
    create: {
      fullName: 'Dawit Bekele',
      email: 'manager@foton-apex.local',
      phone: '+251-91-100-0000',
      password: passwordHash,
      role: 'MARKETING',
    },
  });

  await prisma.user.upsert({
    where: { email: 'yordanosketema@apex.et' },
    update: {
      fullName: 'Yordanos Ketema',
      password: passwordHash,
      role: 'OPERATION',
    },
    create: {
      fullName: 'Yordanos Ketema',
      email: 'yordanosketema@apex.et',
      phone: '+251-91-100-0002',
      password: passwordHash,
      role: 'OPERATION',
    },
  });

  await prisma.user.upsert({
    where: { email: 'admin@foton-apex.local' },
    update: {
      fullName: 'Bethel T.',
      password: passwordHash,
      role: 'ADMIN',
    },
    create: {
      fullName: 'Bethel T.',
      email: 'admin@foton-apex.local',
      phone: '+251-91-100-0003',
      password: passwordHash,
      role: 'ADMIN',
    },
  });

  return manager;
}

async function main() {
  const manager = await seedUsers(prisma);

  if ((await prisma.marketingActivity.count()) === 0) {
    await prisma.marketingActivity.createMany({
      data: [
        {
          reference: 'ACT-1184',
          title: 'Q1 Fleet Commercial Launch',
          type: 'Campaign',
          vehicle: 'Foton Auman EST',
          ownerName: manager.fullName,
          approver: 'Selamawit Tadesse',
          stage: 'APPROVED',
          budget: 45000,
          channels: ['LinkedIn', 'YouTube', 'Showroom'],
          leadsCount: 28,
          startDate: new Date(),
          endDate: new Date(Date.now() + 30 * 86400000),
          theAsk: 'Approve regional demo fleet allocation',
          successGoal: '40 qualified fleet leads',
        },
        {
          reference: 'ACT-1185',
          title: 'Tunland Field Roadshow',
          type: 'Event',
          vehicle: 'Foton Tunland',
          ownerName: manager.fullName,
          approver: 'Selamawit Tadesse',
          stage: 'REVIEW',
          budget: 28000,
          channels: ['Radio', 'WhatsApp', 'Showroom'],
          leadsCount: 14,
          startDate: new Date(Date.now() + 5 * 86400000),
          endDate: new Date(Date.now() + 25 * 86400000),
          theAsk: 'Confirm Bole yard booth permit',
          successGoal: '25 test drives',
        },
        {
          reference: 'ACT-1186',
          title: 'After-Sales Service Promo',
          type: 'Promotion',
          vehicle: 'Foton FSR',
          ownerName: manager.fullName,
          stage: 'BRIEF',
          budget: 9500,
          channels: ['SMS', 'WhatsApp'],
          leadsCount: 0,
          startDate: new Date(Date.now() + 10 * 86400000),
          endDate: new Date(Date.now() + 40 * 86400000),
          theAsk: 'Finalize parts discount tier',
          successGoal: '60 service bookings',
        },
      ],
    });
  }

  if ((await prisma.customer.count()) === 0) {
    const logistics = await prisma.customer.create({
      data: {
        name: 'Abyssinia Freight & Logistics',
        phone: '+251-91-100-0001',
        email: 'fleet@abyssiniafreight.example',
        city: 'Addis Ababa',
        vehicleInterest: 'Foton Auman EST',
        source: 'APEX Connect',
        inquiryRef: 'VC-2WBCJ6',
        status: 'In progress',
        lifetimeValue: 185000,
        ownerName: manager.fullName,
      },
    });

    await prisma.followUp.create({
      data: {
        customerId: logistics.id,
        type: 'Call',
        task: 'Confirm 5-unit demo delivery schedule',
        dueDate: new Date(Date.now() + 3 * 86400000),
        ownerName: manager.fullName,
        status: 'Open',
      },
    });

    await prisma.callLog.create({
      data: {
        customerId: logistics.id,
        duration: '7 min',
        outcome: 'Reviewed financing options and spare parts SLA',
        loggedBy: manager.fullName,
      },
    });
  }

  if ((await prisma.vehicleStock.count()) === 0) {
    await prisma.vehicleStock.createMany({
      data: [
        {
          stockCode: 'FSR-2231',
          model: 'Foton FSR',
          variant: 'Box Truck 6T',
          yard: 'Bole yard',
          inYard: 9,
          reserved: 3,
          etaNextBatch: '2027-01-18',
          status: 'Open',
        },
        {
          stockCode: 'TUN-4102',
          model: 'Foton Tunland',
          variant: '4x4 Double Cab',
          yard: 'Bole yard',
          inYard: 5,
          reserved: 2,
          etaNextBatch: '2027-02-02',
          status: 'In progress',
        },
        {
          stockCode: 'AUM-8801',
          model: 'Foton Auman EST',
          variant: 'Tractor Head',
          yard: 'Diredawa bonded',
          inYard: 2,
          reserved: 2,
          etaNextBatch: '2027-02-15',
          status: 'Delayed',
        },
      ],
    });
  }

  if ((await prisma.purchaseRequest.count()) === 0) {
    await prisma.purchaseRequest.create({
      data: {
        item: 'Brake Pad & Filter Service Kit',
        quantity: 40,
        supplier: 'Foton Parts Hub',
        blocksWO: 'WO-2294',
        value: 6400,
        neededBy: new Date(Date.now() + 7 * 86400000),
        reason: 'Preventive maintenance backlog for fleet handovers',
        status: 'Awaiting approval',
      },
    });
  }

  console.log('Seed complete.');
  console.log('Marketing: manager@foton-apex.local / ApexPass123!');
  console.log('Operation: yordanosketema@apex.et / ApexPass123!');
  console.log('Admin:     admin@foton-apex.local / ApexPass123!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
