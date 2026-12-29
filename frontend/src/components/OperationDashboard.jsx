import React, { useState } from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { ArrowUp, ArrowDown } from 'lucide-react';

const KPI_CARDS = [
  {
    id: 'active-campaigns',
    label: 'ACTIVE CAMPAIGNS',
    value: '12',
    delta: '+3',
    trend: 'up',
    note: 'vs last month',
  },
  {
    id: 'inquiries',
    label: 'INQUIRIES THIS MONTH',
    value: '38',
    delta: '+9',
    trend: 'up',
    note: 'vs last month',
  },
  {
    id: 'open-leads',
    label: 'OPEN LEADS',
    value: '21',
    delta: '-2',
    trend: 'down',
    note: 'vs last month',
  },
  {
    id: 'cpl',
    label: 'COST PER LEAD',
    value: 'ETB 3,240',
    delta: '-8%',
    trend: 'up', // green arrow because lower CPL is positive
    note: 'vs last month',
  },
];

const PIPELINE_STAGES = [
  { id: 'brief', count: 4, title: 'Brief', subtitle: 'Awaiting approval' },
  { id: 'planned', count: 5, title: 'Planned', subtitle: 'Scheduled' },
  { id: 'running', count: 12, title: 'Running', subtitle: 'Live now' },
  { id: 'review', count: 6, title: 'Review', subtitle: 'Waiting on data' },
  { id: 'delayed', count: 3, title: 'Delayed', subtitle: 'Needs action' },
];

const STOCK_DATA = [
  { name: 'Available', value: 42, color: '#16d94b' },
  { name: 'Ordered', value: 38, color: '#18181b' },
  { name: 'Out of stock', value: 20, color: '#ef4444' },
];

const PERFORMANCE_DATA = [
  { day: 'Oct 21', leads: 34 },
  { day: 'Oct 22', leads: 52 },
  { day: 'Oct 23', leads: 71 },
  { day: 'Oct 24', leads: 68 },
  { day: 'Oct 25', leads: 96 },
  { day: 'Oct 26', leads: 88 },
];

const INQUIRIES = [
  {
    id: 'inq-1',
    customer: 'Abel Girma',
    reference: 'VC-2WBCJ6',
    vehicle: 'Foton FSR',
    channel: 'Website',
    received: '18 Nov, 09:12',
    owner: '—',
    status: 'New',
  },
  {
    id: 'inq-2',
    customer: 'Sara Tesfaye',
    reference: 'VC-8KD12M',
    vehicle: 'Foton Tunland',
    channel: 'Website',
    received: '18 Nov, 08:35',
    owner: '—',
    status: 'New',
  },
  {
    id: 'inq-3',
    customer: 'Workneh Aleme',
    reference: 'VC-4P7ZR9',
    vehicle: 'Foton Tipper',
    channel: 'Call',
    received: '17 Nov, 16:20',
    owner: 'Yodit M.',
    status: 'In progress',
  },
];

function CustomLeadTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-md bg-[#0f172a] px-2.5 py-1 text-[11px] font-semibold text-white shadow-md">
      {payload[0].value} leads
    </div>
  );
}

export default function OperationDashboard({ user, onNavigateTab }) {
  const [range, setRange] = useState('7 days');
  const firstName = (user?.name || 'Yordanos K.').split(' ')[0];

  return (
    <div className="space-y-5">
      {/* Greeting Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#0f172a]">
          Good morning, {firstName === 'Yordanos' ? 'Yordanos K.' : firstName}
        </h1>
        <p className="mt-1 text-xs text-slate-500">
          Tuesday, 18 November 2026 · you have completed 80% of your task this
          week. <span className="font-semibold text-slate-900">Keep Shining!</span>
        </p>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {KPI_CARDS.map((card) => {
          const isPositive = card.trend === 'up';
          return (
            <div
              key={card.id}
              className="rounded-xl border border-slate-200/80 bg-white px-5 py-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
            >
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                {card.label}
              </p>
              <p className="mt-1.5 text-2xl font-bold tracking-tight text-[#0f172a]">
                {card.value}
              </p>
              <div className="mt-2 flex items-center gap-1 text-[11px]">
                {isPositive ? (
                  <ArrowUp className="h-3 w-3 text-[#16a34a]" />
                ) : (
                  <ArrowDown className="h-3 w-3 text-rose-500" />
                )}
                <span
                  className={`font-semibold ${
                    isPositive ? 'text-[#16a34a]' : 'text-rose-500'
                  }`}
                >
                  {card.delta}
                </span>
                <span className="text-slate-400">{card.note}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Marketing Pipeline + Charts Container */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <div className="border-b border-slate-100 pb-3.5">
          <h2 className="text-sm font-bold text-[#0f172a]">Marketing pipeline</h2>
          <p className="mt-0.5 text-[11px] text-slate-400">
            Click a stage to open it
          </p>
        </div>

        {/* Pipeline stage cards */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {PIPELINE_STAGES.map((stage) => (
            <button
              key={stage.id}
              type="button"
              onClick={() => onNavigateTab?.('stock')}
              className="rounded-xl border border-slate-200/80 bg-white p-3.5 text-left transition hover:border-[#16d94b] hover:bg-[#f4faf6]"
            >
              <p className="text-lg font-bold text-[#0f172a]">{stage.count}</p>
              <p className="mt-0.5 text-xs font-semibold text-slate-800">
                {stage.title}
              </p>
              <p className="text-[10px] text-slate-400">{stage.subtitle}</p>
            </button>
          ))}
        </div>

        {/* Charts Row */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Stock Overview Donut */}
          <div className="rounded-xl border border-slate-200/80 bg-white p-4 lg:col-span-4">
            <h3 className="text-xs font-bold text-[#0f172a]">Stock Overview</h3>
            <p className="mt-0.5 text-[10px] text-slate-400">
              Vehicles by availability
            </p>

            <div className="mt-3 h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={STOCK_DATA}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={44}
                    outerRadius={68}
                    paddingAngle={4}
                    stroke="none"
                  >
                    {STOCK_DATA.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value, name) => [`${value}%`, name]}
                    contentStyle={{
                      borderRadius: 8,
                      border: '1px solid #e2e8f0',
                      fontSize: 11,
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-1 flex items-center justify-center gap-4 text-[10px] font-medium">
              {STOCK_DATA.map((item) => (
                <div key={item.name} className="flex items-center gap-1.5">
                  <span
                    className="h-2.5 w-2.5 rounded-sm"
                    style={{ backgroundColor: item.color }}
                  />
                  <span style={{ color: item.color === '#18181b' ? '#18181b' : item.color }}>
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Campaign Performance Area Chart */}
          <div className="rounded-xl border border-slate-200/80 bg-white p-4 lg:col-span-8">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-xs font-bold text-[#0f172a]">
                  Campaign performance
                </h3>
                <p className="mt-0.5 text-[10px] text-slate-400">
                  You&apos;re reaching more people than last week
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setRange((prev) => (prev === '7 days' ? '30 days' : '7 days'))
                }
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-medium text-slate-600 hover:bg-slate-100"
              >
                {range}
              </button>
            </div>

            <div className="mt-4 h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={PERFORMANCE_DATA}
                  margin={{ top: 10, right: 12, left: -24, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="opsLeadsFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#16d94b" stopOpacity={0.22} />
                      <stop offset="95%" stopColor="#16d94b" stopOpacity={0.01} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    vertical={false}
                    strokeDasharray="3 3"
                    stroke="#f1f5f9"
                  />
                  <XAxis
                    dataKey="day"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 10, fill: '#94a3b8' }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={false}
                    domain={[20, 110]}
                  />
                  <Tooltip
                    content={<CustomLeadTooltip />}
                    cursor={{
                      stroke: '#86efac',
                      strokeWidth: 1,
                      strokeDasharray: '4 4',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="leads"
                    stroke="#16d94b"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#opsLeadsFill)"
                    activeDot={{
                      r: 4,
                      fill: '#16d94b',
                      stroke: '#ffffff',
                      strokeWidth: 2,
                    }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Customer Connect Inquiries */}
      <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <div className="border-b border-slate-100 px-5 py-4">
          <h2 className="text-sm font-bold text-[#0f172a]">
            Recent Customer Connect inquiries
          </h2>
          <p className="mt-0.5 text-[11px] text-slate-400">
            From the website form · 12 this week
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-xs">
            <thead className="border-b border-slate-100 bg-slate-50/70 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-5 py-3">Customer</th>
                <th className="px-4 py-3">Reference</th>
                <th className="px-4 py-3">Vehicle</th>
                <th className="px-4 py-3">Channel</th>
                <th className="px-4 py-3">Received</th>
                <th className="px-4 py-3">Owner</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {INQUIRIES.map((row) => (
                <tr
                  key={row.id}
                  className="transition hover:bg-slate-50/80"
                >
                  <td className="px-5 py-3.5 font-semibold text-[#0f172a]">
                    {row.customer}
                  </td>
                  <td className="px-4 py-3.5 text-slate-600">{row.reference}</td>
                  <td className="px-4 py-3.5 text-slate-600">{row.vehicle}</td>
                  <td className="px-4 py-3.5 text-slate-600">{row.channel}</td>
                  <td className="px-4 py-3.5 text-slate-600">{row.received}</td>
                  <td className="px-4 py-3.5 text-slate-600">{row.owner}</td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                        row.status === 'In progress'
                          ? 'bg-[#e6f7ec] text-[#15803d]'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
