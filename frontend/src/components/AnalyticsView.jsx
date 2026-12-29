import React, { useMemo, useState } from 'react';
import {
  ChevronDown,
  Download,
  TrendingDown,
  TrendingUp,
  AlertTriangle,
} from 'lucide-react';

const PERIOD_DATA = {
  'Nov 2026': {
    kpis: [
      {
        label: 'TOTAL SPEND',
        value: 'ETB 2,148,000',
        delta: '+12%',
        note: 'vs last month',
        negative: true,
      },
      {
        label: 'LEADS PRODUCED',
        value: '186',
        delta: '+31',
        note: 'vs last month',
        negative: false,
      },
      {
        label: 'COST PER LEAD',
        value: 'ETB 3,240',
        delta: '-8%',
        note: 'vs last month',
        negative: false,
      },
      {
        label: 'DEALS WON',
        value: '18',
        delta: '+5',
        note: 'vs last month',
        negative: false,
      },
    ],
    spendVsLeads: [
      { name: 'FSR', leads: 42, spendPct: 48 },
      { name: 'Tipper', leads: 31, spendPct: 26 },
      { name: 'Ev', leads: 26, spendPct: 38 },
      { name: 'Expo', leads: 33, spendPct: 58 },
      { name: 'Finance', leads: 38, spendPct: 44 },
      { name: 'Radio', leads: 15, spendPct: 14 },
    ],
    leadsCaption: 'Leads 2,148,000',
    channels: [
      { name: 'Facebook', count: 62, pct: 100 },
      { name: 'WhatsApp', count: 41, pct: 66 },
      { name: 'Showroom', count: 38, pct: 61 },
      { name: 'Radio', count: 24, pct: 39 },
      { name: 'Print', count: 12, pct: 20 },
      { name: 'Referral', count: 9, pct: 15 },
    ],
    vehicles: [
      {
        vehicle: 'Foton Truck',
        leads: 74,
        inYard: 86,
        reserved: 21,
        coverage: 74,
        status: 'Open',
      },
      {
        vehicle: 'Foton FSR',
        leads: 48,
        inYard: 22,
        reserved: 14,
        coverage: 45,
        status: 'Delayed',
      },
      {
        vehicle: 'Foton Tipper',
        leads: 39,
        inYard: 31,
        reserved: 9,
        coverage: 72,
        status: 'Open',
      },
      {
        vehicle: 'Foton Tunland',
        leads: 22,
        inYard: 9,
        reserved: 6,
        coverage: 34,
        status: 'Overdue',
      },
      {
        vehicle: 'Foton Ev',
        leads: 15,
        inYard: 4,
        reserved: 3,
        coverage: 22,
        status: 'Overdue',
      },
    ],
  },
  'Oct 2026': {
    kpis: [
      {
        label: 'TOTAL SPEND',
        value: 'ETB 1,918,000',
        delta: '+5%',
        note: 'vs last month',
        negative: true,
      },
      {
        label: 'LEADS PRODUCED',
        value: '155',
        delta: '+14',
        note: 'vs last month',
        negative: false,
      },
      {
        label: 'COST PER LEAD',
        value: 'ETB 3,520',
        delta: '-3%',
        note: 'vs last month',
        negative: false,
      },
      {
        label: 'DEALS WON',
        value: '13',
        delta: '+2',
        note: 'vs last month',
        negative: false,
      },
    ],
    spendVsLeads: [
      { name: 'FSR', leads: 35, spendPct: 40 },
      { name: 'Tipper', leads: 28, spendPct: 30 },
      { name: 'Ev', leads: 19, spendPct: 28 },
      { name: 'Expo', leads: 27, spendPct: 45 },
      { name: 'Finance', leads: 32, spendPct: 38 },
      { name: 'Radio', leads: 14, spendPct: 18 },
    ],
    leadsCaption: 'Leads 1,918,000',
    channels: [
      { name: 'Facebook', count: 51, pct: 100 },
      { name: 'WhatsApp', count: 35, pct: 68 },
      { name: 'Showroom', count: 31, pct: 60 },
      { name: 'Radio', count: 19, pct: 37 },
      { name: 'Print', count: 11, pct: 22 },
      { name: 'Referral', count: 8, pct: 16 },
    ],
    vehicles: [
      {
        vehicle: 'Foton Truck',
        leads: 61,
        inYard: 78,
        reserved: 18,
        coverage: 71,
        status: 'Open',
      },
      {
        vehicle: 'Foton FSR',
        leads: 39,
        inYard: 25,
        reserved: 11,
        coverage: 52,
        status: 'Open',
      },
      {
        vehicle: 'Foton Tipper',
        leads: 30,
        inYard: 27,
        reserved: 8,
        coverage: 65,
        status: 'Open',
      },
      {
        vehicle: 'Foton Tunland',
        leads: 16,
        inYard: 11,
        reserved: 4,
        coverage: 42,
        status: 'Delayed',
      },
      {
        vehicle: 'Foton Ev',
        leads: 9,
        inYard: 5,
        reserved: 2,
        coverage: 29,
        status: 'Overdue',
      },
    ],
  },
};

const DATA_QUALITY_ITEMS = [
  {
    id: 'dq1',
    text: '3 activities missing an approved creative',
    actionLabel: 'Fix in Document →',
    tab: 'document',
  },
  {
    id: 'dq2',
    text: '7 inquiries not yet assigned',
    actionLabel: 'Fix in CRM →',
    tab: 'crm',
  },
  {
    id: 'dq3',
    text: '2 leads saved without a phone number',
    actionLabel: 'Fix in CRM →',
    tab: 'crm',
  },
  {
    id: 'dq4',
    text: '1 movement without a delivery note',
    actionLabel: 'Fix in Operations →',
    tab: 'operations',
  },
];

function getStatusBadge(status) {
  if (status === 'Open') return 'bg-[#e6f6ec] text-[#15803d]';
  if (status === 'Delayed') return 'bg-amber-100/90 text-amber-800';
  return 'bg-rose-100/80 text-rose-700';
}

function getCoverageBarColor(status) {
  if (status === 'Open') return 'bg-[#1e5f3e]';
  if (status === 'Delayed') return 'bg-amber-500';
  return 'bg-rose-600';
}

export default function AnalyticsView({ onNavigateTab }) {
  const [period, setPeriod] = useState('Nov 2026');
  const [hiddenChannels, setHiddenChannels] = useState([]);

  const data = PERIOD_DATA[period] || PERIOD_DATA['Nov 2026'];

  const maxLeads = useMemo(
    () => Math.max(...data.spendVsLeads.map((d) => d.leads), 1),
    [data]
  );

  const toggleChannel = (name) => {
    setHiddenChannels((prev) =>
      prev.includes(name) ? prev.filter((c) => c !== name) : [...prev, name]
    );
  };

  return (
    <div className="space-y-5">
      {/* Header row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold tracking-tight text-[#0f172a]">
          Analytics
        </h1>

        <div className="flex items-center gap-3">
          <div className="relative">
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="appearance-none rounded-lg border border-slate-200 bg-white py-2 pl-4 pr-10 text-xs font-medium text-slate-800 shadow-sm focus:border-[#16d94b] focus:outline-none"
            >
              <option value="Nov 2026">Nov 2026</option>
              <option value="Oct 2026">Oct 2026</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-lg bg-[#16d94b] px-4 py-2 text-xs font-semibold text-[#06210e] shadow-sm transition hover:bg-[#12c242]"
          >
            <Download className="h-3.5 w-3.5 stroke-[2.2]" />
            Export as PDF
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {data.kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-slate-200/80 bg-white px-5 py-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
          >
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              {kpi.label}
            </p>
            <p className="mt-1.5 text-2xl font-bold text-slate-900">
              {kpi.value}
            </p>
            <div className="mt-2 flex items-center gap-1 text-[11px]">
              {kpi.negative ? (
                <TrendingDown className="h-3.5 w-3.5 text-rose-500" />
              ) : (
                <TrendingUp className="h-3.5 w-3.5 text-[#16a34a]" />
              )}
              <span className={kpi.negative ? 'text-rose-500' : 'text-[#16a34a]'}>
                {kpi.delta}
              </span>
              <span className="text-slate-400">{kpi.note}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts row: Spend vs leads + Leads by channel */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* Spend vs leads */}
        <section className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] xl:col-span-7">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Spend vs leads
            </h2>
            <p className="text-[11px] text-slate-400">
              Per activity · {period}
            </p>
          </div>

          <div className="mt-6 flex h-44 items-end gap-6 px-2">
            {data.spendVsLeads.map((item) => {
              const leadHeight = Math.max(16, Math.round((item.leads / maxLeads) * 100));
              return (
                <div
                  key={item.name}
                  className="flex flex-1 flex-col items-center"
                >
                  <span className="mb-1.5 text-[10px] font-medium text-slate-500">
                    {item.leads}
                  </span>
                  <div className="flex h-32 w-full items-end justify-center gap-1">
                    <div
                      className="w-3.5 rounded-t bg-[#16d94b]"
                      style={{ height: `${leadHeight}%` }}
                      title={`${item.name} leads: ${item.leads}`}
                    />
                    <div
                      className="w-3.5 rounded-t bg-slate-200"
                      style={{ height: `${item.spendPct}%` }}
                      title={`${item.name} spend share: ${item.spendPct}%`}
                    />
                  </div>
                  <span className="mt-2 text-[10px] text-slate-500">
                    {item.name}
                  </span>
                </div>
              );
            })}
          </div>

          <p className="mt-3 text-[10px] text-slate-400">{data.leadsCaption}</p>
        </section>

        {/* Leads by channel */}
        <section className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] xl:col-span-5">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Leads by channel
            </h2>
            <p className="text-[11px] text-slate-400">Click to hide a slice</p>
          </div>

          <div className="mt-5 space-y-3.5">
            {data.channels.map((ch) => {
              const hidden = hiddenChannels.includes(ch.name);
              return (
                <button
                  key={ch.name}
                  type="button"
                  onClick={() => toggleChannel(ch.name)}
                  className={`flex w-full items-center gap-3 text-left transition ${
                    hidden ? 'opacity-40' : 'hover:opacity-90'
                  }`}
                >
                  <span className="w-20 shrink-0 text-xs text-slate-600">
                    {ch.name}
                  </span>
                  <div className="h-1.5 flex-1 rounded-full bg-slate-100">
                    <div
                      className="h-1.5 rounded-full bg-[#1e5f3e] transition-all"
                      style={{ width: hidden ? '0%' : `${ch.pct}%` }}
                    />
                  </div>
                  <span className="w-6 text-right text-xs font-semibold text-slate-800">
                    {hidden ? 0 : ch.count}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Bottom row: Vehicle interest vs stock + Data quality */}
      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-12">
        {/* Vehicle interest vs stock */}
        <section className="rounded-xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)] xl:col-span-8">
          <div className="border-b border-slate-100 px-6 py-4">
            <h2 className="text-sm font-semibold text-slate-900">
              Vehicle interest vs stock
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  <th className="px-6 py-3">Vehicle</th>
                  <th className="px-3 py-3">Leads</th>
                  <th className="px-3 py-3">In yard</th>
                  <th className="px-3 py-3">Reserved</th>
                  <th className="px-3 py-3">Coverage</th>
                  <th className="px-6 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.vehicles.map((row) => (
                  <tr key={row.vehicle} className="hover:bg-slate-50/60">
                    <td className="whitespace-nowrap px-6 py-3.5 font-semibold text-slate-900">
                      {row.vehicle}
                    </td>
                    <td className="px-3 py-3.5 text-slate-600">{row.leads}</td>
                    <td className="px-3 py-3.5 text-slate-600">{row.inYard}</td>
                    <td className="px-3 py-3.5 text-slate-600">{row.reserved}</td>
                    <td className="w-36 px-3 py-3.5">
                      <div className="h-1.5 w-full rounded-full bg-slate-100">
                        <div
                          className={`h-1.5 rounded-full ${getCoverageBarColor(
                            row.status
                          )}`}
                          style={{ width: `${row.coverage}%` }}
                        />
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-6 py-3.5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-medium ${getStatusBadge(
                          row.status
                        )}`}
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

        {/* Data quality */}
        <section className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] xl:col-span-4">
          <h2 className="border-b border-slate-100 pb-3 text-sm font-semibold text-slate-900">
            Data quality
          </h2>

          <ul className="mt-3 space-y-3.5">
            {DATA_QUALITY_ITEMS.map((item) => (
              <li
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-2 text-xs"
              >
                <div className="flex items-center gap-2 text-slate-700">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                  <span>{item.text}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigateTab?.(item.tab)}
                  className="font-semibold text-[#1e5f3e] hover:underline"
                >
                  {item.actionLabel}
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
