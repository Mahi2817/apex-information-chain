import React, { useMemo, useState } from 'react';
import { ChevronDown, TrendingUp } from 'lucide-react';

const SUB_TABS = [
  { id: 'vehicles', label: 'Vehicles & stock' },
  { id: 'assembly', label: 'Assembly' },
  { id: 'showrooms', label: 'Showrooms' },
  { id: 'movement', label: 'Movement' },
];

const KPIS = [
  { label: 'UNITS IN YARD', value: '214', delta: '+18', note: 'vs last month' },
  { label: 'IN TRANSIT', value: '62', delta: '+24', note: 'vs last month' },
  { label: 'RESERVED', value: '47', delta: '+6', note: 'vs last month' },
  { label: 'AVG DAYS IN YARD', value: '42', delta: '-5', note: 'vs last month' },
];

const STOCK_ROWS = [
  {
    code: 'FSR-2231',
    model: 'Foton FSR',
    variant: '4x2 cargo box 3.5 t',
    yard: 'Bole yard',
    inYard: 12,
    reserved: 5,
    eta: '28 Nov',
    status: 'Open',
  },
  {
    code: 'TRK-8802',
    model: 'Foton Truck',
    variant: '8 t flatbed',
    yard: 'Diredawa bonded',
    inYard: 34,
    reserved: 19,
    eta: '05 Dec',
    status: 'In progress',
  },
  {
    code: 'TIP-1450',
    model: 'Foton Tipper',
    variant: '6 m³ steel body',
    yard: 'Bole yard',
    inYard: 9,
    reserved: 6,
    eta: '12 Dec',
    status: 'Delayed',
  },
  {
    code: 'TUN-3311',
    model: 'Foton Tunland',
    variant: 'Double cab 4x4',
    yard: 'Adama showroom',
    inYard: 7,
    reserved: 3,
    eta: '22 Nov',
    status: 'Open',
  },
  {
    code: 'EVR-0024',
    model: 'Foton Ev',
    variant: 'City delivery van',
    yard: 'Bole yard',
    inYard: 4,
    reserved: 3,
    eta: '30 Nov',
    status: 'Delayed',
  },
  {
    code: 'FSR-2240',
    model: 'Foton FSR',
    variant: 'Refrigerated body',
    yard: 'Hawassa yard',
    inYard: 15,
    reserved: 4,
    eta: '—',
    status: 'Open',
  },
  {
    code: 'TRK-8877',
    model: 'Foton Truck',
    variant: 'Fuel tanker 8 m³',
    yard: 'Mekelle yard',
    inYard: 11,
    reserved: 7,
    eta: '18 Dec',
    status: 'In progress',
  },
];

function getStatusClasses(status) {
  if (status === 'Delayed') {
    return 'bg-amber-100/90 text-amber-800';
  }
  if (status === 'In progress') {
    return 'bg-[#e6f6ec] text-[#15803d]';
  }
  return 'bg-[#e6f6ec] text-[#15803d]';
}

export default function OperationsView() {
  const [modelFilter, setModelFilter] = useState('All models');
  const [activeSubTab, setActiveSubTab] = useState('vehicles');

  const models = useMemo(
    () => ['All models', ...Array.from(new Set(STOCK_ROWS.map((r) => r.model)))],
    []
  );

  const filteredRows = useMemo(() => {
    if (modelFilter === 'All models') return STOCK_ROWS;
    return STOCK_ROWS.filter((row) => row.model === modelFilter);
  }, [modelFilter]);

  return (
    <div className="space-y-5">
      {/* Header row */}
      <div className="flex flex-wrap items-center gap-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0f172a]">
            Vehicles &amp; Stock
          </h1>
          <p className="mt-0.5 text-xs text-slate-500">
            What is in the yard, ordered, and spoken for.
          </p>
        </div>

        <div className="relative">
          <select
            value={modelFilter}
            onChange={(e) => setModelFilter(e.target.value)}
            className="w-48 appearance-none rounded-lg border border-slate-200 bg-white py-2 pl-3.5 pr-9 text-xs font-medium text-slate-800 shadow-sm focus:border-[#16d94b] focus:outline-none"
          >
            {models.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {KPIS.map((kpi) => (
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
              <TrendingUp className="h-3.5 w-3.5 text-[#16a34a]" />
              <span className="font-medium text-[#16a34a]">{kpi.delta}</span>
              <span className="text-slate-400">{kpi.note}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Underline sub-tabs */}
      <div className="flex flex-wrap items-center gap-8 border-b border-slate-200/80">
        {SUB_TABS.map((tab) => {
          const active = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveSubTab(tab.id)}
              className={`border-b-2 pb-2.5 text-xs font-semibold transition ${
                active
                  ? 'border-[#1e5f3e] text-[#0f172a]'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      {activeSubTab === 'vehicles' ? (
        <section className="rounded-xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <div className="border-b border-slate-100 px-6 py-4">
            <h2 className="text-sm font-semibold text-slate-900">
              Stock by model
            </h2>
            <p className="mt-0.5 text-[11px] text-slate-400">
              Updated 18 Nov, 07:40
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  <th className="px-6 py-3.5">Stock code</th>
                  <th className="px-3 py-3.5">Model</th>
                  <th className="px-3 py-3.5">Variant</th>
                  <th className="px-3 py-3.5">Yard</th>
                  <th className="px-3 py-3.5">In yard</th>
                  <th className="px-3 py-3.5">Reserved</th>
                  <th className="px-3 py-3.5">ETA next batch</th>
                  <th className="px-6 py-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredRows.map((row) => (
                  <tr key={row.code} className="transition hover:bg-slate-50/70">
                    <td className="whitespace-nowrap px-6 py-3.5 font-semibold text-slate-900">
                      {row.code}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3.5 text-slate-600">
                      {row.model}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3.5 text-slate-600">
                      {row.variant}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3.5 text-slate-600">
                      {row.yard}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3.5 text-slate-700">
                      {row.inYard}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3.5 text-slate-700">
                      {row.reserved}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3.5 text-slate-600">
                      {row.eta}
                    </td>
                    <td className="whitespace-nowrap px-6 py-3.5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-medium ${getStatusClasses(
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
      ) : (
        <section className="rounded-xl border border-slate-200/80 bg-white p-8 text-center shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <h2 className="text-sm font-semibold capitalize text-slate-900">
            {SUB_TABS.find((t) => t.id === activeSubTab)?.label} Workspace
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Connected to backend API endpoint{' '}
            <code>/api/operations/{activeSubTab}</code>.
          </p>
        </section>
      )}
    </div>
  );
}
