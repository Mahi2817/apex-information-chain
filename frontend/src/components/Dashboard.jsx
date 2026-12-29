import React, { useEffect, useState } from 'react';
import {
  Plus,
  Phone,
  Mail,
  MessageSquare,
  Store,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  ReferenceDot,
  ReferenceLine,
} from 'recharts';
import api from '../api';

const FALLBACK_SUMMARY = {
  greetingName: 'Abel',
  dateLabel: 'Tuesday, 18 November 2026',
  attentionCount: 4,
  kpis: {
    activeCampaigns: 12,
    activeCampaignsDelta: '+3 vs last month',
    inquiriesThisMonth: 38,
    inquiriesDelta: '+9 vs last month',
    openLeads: 21,
    openLeadsDelta: '-2 vs last month',
    costPerLead: 'ETB 3,240',
    costPerLeadDelta: '-8% vs last month',
  },
  pipeline: [
    { key: 'brief', count: 4, label: 'Brief', sub: 'Awaiting approval' },
    { key: 'planned', count: 5, label: 'Planned', sub: 'Scheduled' },
    { key: 'running', count: 12, label: 'Running', sub: 'Live now' },
    { key: 'review', count: 6, label: 'Review', sub: 'Waiting on data' },
    { key: 'delayed', count: 3, label: 'Delayed', sub: 'Needs action' },
  ],
  stockOverview: [
    { name: 'Available', value: 52, color: '#16d94b' },
    { name: 'Ordered', value: 30, color: '#0b0f0c' },
    { name: 'Out of stock', value: 18, color: '#ff1e1e' },
  ],
  campaignPerformance: [
    { day: 'Oct 21', leads: 34 },
    { day: 'Oct 22', leads: 52 },
    { day: 'Oct 23', leads: 71 },
    { day: 'Oct 24', leads: 64 },
    { day: 'Oct 25', leads: 96 },
    { day: 'Oct 26', leads: 79 },
  ],
  followUpsDueCount: 3,
  followUps: [
    {
      id: 1,
      name: 'Kebede Worku',
      detail: 'Finance quote · today',
      type: 'phone',
      overdue: false,
    },
    {
      id: 2,
      name: 'Yonas Kifle',
      detail: 'Overdue · 16 Nov',
      type: 'mail',
      overdue: true,
    },
    {
      id: 3,
      name: 'Selam Bekele',
      detail: 'Price list · 19 Nov',
      type: 'chat',
      overdue: false,
    },
    {
      id: 4,
      name: 'Dereje Wolde',
      detail: 'Test drive · 21 Nov',
      type: 'store',
      overdue: false,
    },
  ],
  recentInquiriesCount: 12,
  recentInquiries: [
    {
      id: 1,
      customer: 'Abel Girma',
      reference: 'VC-2WBCJ6',
      vehicle: 'Foton FSR',
      channel: 'Website',
      received: '18 Nov, 09:12',
      owner: '—',
      status: 'New',
    },
    {
      id: 2,
      customer: 'Sara Tesfaye',
      reference: 'VC-8KD12M',
      vehicle: 'Foton Tunland',
      channel: 'Website',
      received: '18 Nov, 08:35',
      owner: '—',
      status: 'New',
    },
    {
      id: 3,
      customer: 'Workneh Aleme',
      reference: 'VC-4P7ZR9',
      vehicle: 'Foton Tipper',
      channel: 'Call',
      received: '17 Nov, 16:20',
      owner: 'Yodit M.',
      status: 'In progress',
    },
    {
      id: 4,
      customer: 'Mengistu Bulti',
      reference: 'VC-9LT3NE',
      vehicle: 'Foton Truck',
      channel: 'Showroom',
      received: '17 Nov, 11:04',
      owner: 'Abel A.',
      status: 'In progress',
    },
  ],
};

function FollowUpIcon({ type }) {
  const map = {
    phone: Phone,
    mail: Mail,
    chat: MessageSquare,
    store: Store,
  };
  const Icon = map[type] || Phone;
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e8f8ed] text-[#16a34a]">
      <Icon className="h-4 w-4" />
    </span>
  );
}

export default function Dashboard({ onNewActivity, onSelectStage }) {
  const [summary, setSummary] = useState(FALLBACK_SUMMARY);
  const [range, setRange] = useState('7 days');

  useEffect(() => {
    let mounted = true;
    const loadSummary = async () => {
      try {
        const { data } = await api.get('/dashboard/summary');
        if (!mounted || !data) return;

        setSummary((prev) => ({
          ...prev,
          ...data,
          kpis: { ...prev.kpis, ...(data.kpis || {}) },
          pipeline: Array.isArray(data.pipeline) && data.pipeline.length ? data.pipeline : prev.pipeline,
          stockOverview:
            Array.isArray(data.stockOverview) && data.stockOverview.length
              ? data.stockOverview
              : prev.stockOverview,
          campaignPerformance:
            Array.isArray(data.campaignPerformance) && data.campaignPerformance.length
              ? data.campaignPerformance
              : prev.campaignPerformance,
          followUps:
            Array.isArray(data.followUps) && data.followUps.length ? data.followUps : prev.followUps,
          recentInquiries:
            Array.isArray(data.recentInquiries) && data.recentInquiries.length
              ? data.recentInquiries
              : prev.recentInquiries,
        }));
      } catch (err) {
        console.warn('Using fallback dashboard summary:', err?.message || err);
      }
    };
    loadSummary();
    return () => {
      mounted = false;
    };
  }, []);

  const userName = (() => {
    try {
      const stored = JSON.parse(localStorage.getItem('apex_user') || 'null');
      return stored?.fullName?.split(' ')[0] || summary.greetingName;
    } catch {
      return summary.greetingName;
    }
  })();

  const peakPoint = summary.campaignPerformance.reduce(
    (best, item) => (item.leads > best.leads ? item : best),
    summary.campaignPerformance[0] || { day: 'Oct 25', leads: 96 }
  );

  const kpiCards = [
    {
      label: 'ACTIVE CAMPAIGNS',
      value: summary.kpis.activeCampaigns,
      delta: summary.kpis.activeCampaignsDelta,
      negative: false,
    },
    {
      label: 'INQUIRIES THIS MONTH',
      value: summary.kpis.inquiriesThisMonth,
      delta: summary.kpis.inquiriesDelta,
      negative: false,
    },
    {
      label: 'OPEN LEADS',
      value: summary.kpis.openLeads,
      delta: summary.kpis.openLeadsDelta,
      negative: true,
    },
    {
      label: 'COST PER LEAD',
      value: summary.kpis.costPerLead,
      delta: summary.kpis.costPerLeadDelta,
      negative: false,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Greeting header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0f172a]">
            Good morning, {userName}
          </h1>
          <p className="mt-0.5 text-xs text-slate-500">
            {summary.dateLabel} · {summary.attentionCount} things need your attention
          </p>
        </div>

        <button
          type="button"
          onClick={onNewActivity}
          className="inline-flex items-center gap-2 rounded-lg bg-[#16d94b] px-4 py-2.5 text-xs font-semibold text-[#06210e] shadow-sm transition hover:bg-[#12c242]"
        >
          <Plus className="h-4 w-4 stroke-[2.5]" />
          New marketing activity
        </button>
      </div>

      {/* Top KPI row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpiCards.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-slate-200/80 bg-white px-5 py-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
          >
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              {kpi.label}
            </p>
            <p className="mt-1.5 text-2xl font-bold text-slate-900">{kpi.value}</p>
            <div className="mt-2 flex items-center gap-1 text-[11px]">
              {kpi.negative ? (
                <TrendingDown className="h-3.5 w-3.5 text-red-500" />
              ) : (
                <TrendingUp className="h-3.5 w-3.5 text-[#16a34a]" />
              )}
              <span className={kpi.negative ? 'text-red-500' : 'text-[#16a34a]'}>
                {kpi.delta.split(' ')[0]}
              </span>
              <span className="text-slate-400">
                {kpi.delta.replace(/^[^\s]+\s*/, '')}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Middle grid: Pipeline + Charts (8 cols) & Follow-ups due (4 cols) */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="space-y-5 xl:col-span-8">
          {/* Marketing pipeline */}
          <section className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <div className="mb-4">
              <h2 className="text-sm font-semibold text-slate-900">Marketing pipeline</h2>
              <p className="text-[11px] text-slate-400">Click a stage to open it</p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              {summary.pipeline.map((stage) => (
                <button
                  key={stage.key}
                  type="button"
                  onClick={() => onSelectStage?.(stage.key)}
                  className="rounded-lg border border-slate-200/80 bg-white px-3.5 py-3 text-left transition hover:border-[#16d94b] hover:bg-[#f7fcf9]"
                >
                  <div className="text-lg font-bold text-slate-900">{stage.count}</div>
                  <div className="mt-0.5 text-xs font-semibold text-slate-800">
                    {stage.label}
                  </div>
                  <div className="mt-0.5 text-[10px] text-slate-400">{stage.sub}</div>
                </button>
              ))}
            </div>

            {/* Charts row inside pipeline card */}
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-12">
              {/* Stock Overview Donut */}
              <div className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-4 md:col-span-5">
                <div>
                  <h3 className="text-xs font-semibold text-slate-900">Stock Overview</h3>
                  <p className="text-[10px] text-slate-400">Vehicles by availability</p>
                </div>

                <div className="my-2 h-40 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={summary.stockOverview}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={38}
                        outerRadius={62}
                        paddingAngle={2}
                        stroke="none"
                      >
                        {summary.stockOverview.map((entry) => (
                          <Cell key={entry.name} fill={entry.color} />
                        ))}
                      </Pie>
                      <RechartsTooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="flex items-center justify-center gap-3 text-[10px] text-slate-600">
                  {summary.stockOverview.map((item) => (
                    <span key={item.name} className="inline-flex items-center gap-1.5">
                      <span
                        className="h-2 w-2 rounded-[2px]"
                        style={{ backgroundColor: item.color }}
                      />
                      {item.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Campaign Performance Area Chart */}
              <div className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-4 md:col-span-7">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-xs font-semibold text-slate-900">
                      Campaign performance
                    </h3>
                    <p className="text-[10px] text-slate-400">
                      You&apos;re reaching more people than last week
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setRange((prev) => (prev === '7 days' ? '30 days' : '7 days'))
                    }
                    className="rounded-md border border-slate-200 px-2.5 py-1 text-[10px] font-medium text-slate-600 hover:bg-slate-50"
                  >
                    {range}
                  </button>
                </div>

                <div className="mt-2 h-44 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={summary.campaignPerformance}
                      margin={{ top: 24, right: 12, left: 12, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient id="apexLeadFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#16d94b" stopOpacity={0.22} />
                          <stop offset="100%" stopColor="#16d94b" stopOpacity={0.01} />
                        </linearGradient>
                      </defs>
                      <XAxis
                        dataKey="day"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 10, fill: '#94a3b8' }}
                      />
                      <RechartsTooltip />
                      <ReferenceLine
                        x={peakPoint.day}
                        stroke="#86efac"
                        strokeDasharray="3 3"
                      />
                      <Area
                        type="monotone"
                        dataKey="leads"
                        stroke="#16d94b"
                        strokeWidth={2.5}
                        fill="url(#apexLeadFill)"
                      />
                      <ReferenceDot
                        x={peakPoint.day}
                        y={peakPoint.leads}
                        r={4}
                        fill="#16d94b"
                        stroke="#ffffff"
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </section>

{/* Recent Customer Connect inquiries */}
         <section className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
           <div className="mb-3">
             <h2 className="text-sm font-semibold text-slate-900">
               Recent Customer Connect inquiries
             </h2>
             <p className="text-[11px] text-slate-400">
               From the website form Â· {summary.recentInquiriesCount} this week
             </p>
           </div>


           <div className="overflow-x-auto">
             <table className="w-full text-left text-xs">
               <thead>
                 <tr className="border-b border-slate-100 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                   <th className="py-2.5 pr-4">Customer</th>
                   <th className="px-3 py-2.5">Reference</th>
                   <th className="px-3 py-2.5">Vehicle</th>
                   <th className="px-3 py-2.5">Channel</th>
                   <th className="px-3 py-2.5">Received</th>
                   <th className="px-3 py-2.5">Owner</th>
                   <th className="py-2.5 pl-3 text-right">Status</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-100">
                 {summary.recentInquiries.map((row) => {
                   const isNew = row.status === 'New';
                   return (
                     <tr key={row.id} className="hover:bg-slate-50/70">
                       <td className="py-3 pr-4 font-semibold text-slate-900">
                         {row.customer}
                       </td>
                       <td className="px-3 py-3 text-slate-500">{row.reference}</td>
                       <td className="px-3 py-3 text-slate-600">{row.vehicle}</td>
                       <td className="px-3 py-3 text-slate-600">{row.channel}</td>
                       <td className="px-3 py-3 text-slate-500">{row.received}</td>
                       <td className="px-3 py-3 text-slate-500">{row.owner}</td>
                       <td className="py-3 pl-3 text-right">
                         <span
                           className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-medium ${
                             isNew
                               ? 'bg-slate-100 text-slate-600'
                               : 'bg-[#e8f8ed] text-[#15803d]'
                           }`}
                         >
                           {row.status}
                         </span>
                       </td>
                     </tr>
                   );
                 })}
               </tbody>
             </table>
           </div>
         </section>
       </div>

        {/* Right column: Follow-ups due */}
        <aside className="xl:col-span-4">
          <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <h2 className="text-sm font-semibold text-slate-900">Follow-ups due</h2>
            <p className="text-[11px] text-slate-400">{summary.followUpsDueCount} today</p>

            <div className="mt-4 divide-y divide-slate-100">
              {summary.followUps.map((item) => (
                <div key={item.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                  <FollowUpIcon type={item.type} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-slate-900">
                      {item.name}
                    </p>
                    <p
                      className={`truncate text-[11px] ${
                        item.overdue ? 'text-red-500' : 'text-slate-400'
                      }`}
                    >
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
