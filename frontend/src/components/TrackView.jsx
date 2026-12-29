import React, { useMemo, useState } from 'react';
import {
  Download,
  LayoutGrid,
  Search,
  ChevronDown,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';

const INITIAL_ACTIVITIES = [
  {
    id: 'tr1',
    activity: 'Foton FSR launch — Bole',
    type: 'Digital campaign',
    owner: 'Abel A.',
    status: 'In progress',
    runs: '09–29 Nov',
    leads: 42,
    budget: 'ETB 180,000',
    progress: 60,
  },
  {
    id: 'tr2',
    activity: 'Tipper fleet day — Adama',
    type: 'Event',
    owner: 'Yodit M.',
    status: 'In progress',
    runs: '14–15 Nov',
    leads: 31,
    budget: 'ETB 95,000',
    progress: 75,
  },
  {
    id: 'tr3',
    activity: 'Tunland double-cab promo',
    type: 'Promotion',
    owner: 'Hanna Lemma',
    status: 'Delayed',
    runs: '03–24 Nov',
    leads: 12,
    budget: 'ETB 120,000',
    progress: 38,
  },
  {
    id: 'tr4',
    activity: 'Ev demo drive week',
    type: 'Event',
    owner: 'Mulugeta D.',
    status: 'In progress',
    runs: '20–26 Nov',
    leads: 26,
    budget: 'ETB 140,000',
    progress: 30,
  },
  {
    id: 'tr5',
    activity: 'Truck financing 36-month',
    type: 'Campaign',
    owner: 'Abel A.',
    status: 'In progress',
    runs: '26 Oct–30 Nov',
    leads: 38,
    budget: 'ETB 160,000',
    progress: 88,
  },
  {
    id: 'tr6',
    activity: 'Foton Truck after-sales call',
    type: 'Campaign',
    owner: 'Hanna Lemma',
    status: 'Delayed',
    runs: '06–19 Nov',
    leads: 9,
    budget: 'ETB 45,000',
    progress: 42,
  },
  {
    id: 'tr7',
    activity: 'Addis construction expo',
    type: 'Event',
    owner: 'Abel A.',
    status: 'In progress',
    runs: '21–23 Nov',
    leads: 33,
    budget: 'ETB 210,000',
    progress: 44,
  },
  {
    id: 'tr8',
    activity: 'Adama showroom relaunch',
    type: 'Event',
    owner: 'Hanna Lemma',
    status: 'Completed',
    runs: '26–27 Sep',
    leads: 44,
    budget: 'ETB 145,000',
    progress: 100,
  },
];

const STATUS_PILLS = ['Not started', 'In progress', 'Delayed', 'Completed'];

const KPIS = [
  {
    label: 'RUNNING NOW',
    value: '12',
    delta: '+4',
    note: 'vs last month',
    negative: false,
  },
  {
    label: 'LEADS PRODUCED',
    value: '186',
    delta: '+31',
    note: 'vs last month',
    negative: false,
  },
  {
    label: 'SPEND TO DATE',
    value: 'ETB 2.1M',
    delta: '+12%',
    note: 'vs last month',
    negative: true,
  },
  {
    label: 'DELAYED',
    value: '3',
    delta: '-1',
    note: 'vs last month',
    negative: false,
  },
];

function getStatusClasses(status) {
  if (status === 'Completed') {
    return 'bg-[#1e5f3e] text-white';
  }
  if (status === 'Delayed') {
    return 'bg-amber-100/90 text-amber-800';
  }
  if (status === 'Not started') {
    return 'bg-slate-100 text-slate-600';
  }
  return 'bg-[#e6f6ec] text-[#15803d]';
}

function getBarColor(status) {
  if (status === 'Delayed') return 'bg-amber-500';
  return 'bg-[#1e5f3e]';
}

export default function TrackView({ onOpenTaskMatrix }) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState(null);
  const [ownerFilter, setOwnerFilter] = useState('all');

  const owners = useMemo(
    () => Array.from(new Set(INITIAL_ACTIVITIES.map((a) => a.owner))),
    []
  );

  const filteredActivities = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INITIAL_ACTIVITIES.filter((row) => {
      const matchesQuery =
        !q ||
        row.activity.toLowerCase().includes(q) ||
        row.type.toLowerCase().includes(q) ||
        row.owner.toLowerCase().includes(q);
      const matchesStatus = !statusFilter || row.status === statusFilter;
      const matchesOwner = ownerFilter === 'all' || row.owner === ownerFilter;
      return matchesQuery && matchesStatus && matchesOwner;
    });
  }, [query, statusFilter, ownerFilter]);

  const handleExportCsv = () => {
    const headers = [
      'Activity',
      'Type',
      'Owner',
      'Status',
      'Runs',
      'Leads',
      'Budget',
      'Progress',
    ];
    const rows = filteredActivities.map((r) => [
      `"${r.activity}"`,
      `"${r.type}"`,
      `"${r.owner}"`,
      `"${r.status}"`,
      `"${r.runs}"`,
      r.leads,
      `"${r.budget}"`,
      `${r.progress}%`,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'apex-track-activities.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      {/* Header row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0f172a]">Track</h1>
          <p className="mt-0.5 text-xs text-slate-500">
            Every activity, its status, and what it produced.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </button>

          <button
            type="button"
            onClick={onOpenTaskMatrix}
            className="inline-flex items-center gap-2 rounded-lg bg-[#16d94b] px-4 py-2 text-xs font-semibold text-[#06210e] shadow-sm transition hover:bg-[#12c242]"
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            Task matrix
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {KPIS.map((kpi) => (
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
                {kpi.delta}
              </span>
              <span className="text-slate-400">{kpi.note}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Search + status pills + owner select */}
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="relative w-full max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search activities..."
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-800 placeholder-slate-400 focus:border-[#16d94b] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {STATUS_PILLS.map((status) => {
            const active = statusFilter === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() =>
                  setStatusFilter((prev) => (prev === status ? null : status))
                }
                className={`rounded-full px-3.5 py-1.5 text-[11px] font-medium transition ${
                  active
                    ? 'bg-[#1e5f3e] text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {status}
              </button>
            );
          })}
        </div>

        <div className="relative">
          <select
            value={ownerFilter}
            onChange={(e) => setOwnerFilter(e.target.value)}
            className="appearance-none rounded-full bg-[#1e5f3e] py-1.5 pl-3.5 pr-8 text-[11px] font-medium text-white focus:outline-none"
          >
            <option value="all" className="bg-white text-slate-800">
              Owner: all
            </option>
            {owners.map((owner) => (
              <option key={owner} value={owner} className="bg-white text-slate-800">
                {owner}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/90" />
        </div>
      </div>

      {/* All activities table */}
      <section className="rounded-xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <div className="border-b border-slate-100 px-6 py-4">
          <h2 className="text-sm font-semibold text-slate-900">All activities</h2>
          <p className="mt-0.5 text-[11px] text-slate-400">
            24 records · sorted by start date
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                <th className="px-6 py-3.5">Activity</th>
                <th className="px-3 py-3.5">Type</th>
                <th className="px-3 py-3.5">Owner</th>
                <th className="px-3 py-3.5">Status</th>
                <th className="px-3 py-3.5">Runs</th>
                <th className="px-3 py-3.5">Leads</th>
                <th className="px-3 py-3.5">Budget</th>
                <th className="px-6 py-3.5">Progress</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredActivities.map((row) => (
                <tr key={row.id} className="transition hover:bg-slate-50/70">
                  <td className="whitespace-nowrap px-6 py-3.5 font-semibold text-slate-900">
                    {row.activity}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3.5 text-slate-500">
                    {row.type}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3.5 text-slate-600">
                    {row.owner}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3.5">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-medium ${getStatusClasses(
                        row.status
                      )}`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-3 py-3.5 text-slate-500">
                    {row.runs}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3.5 font-medium text-slate-700">
                    {row.leads}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3.5 text-slate-600">
                    {row.budget}
                  </td>
                  <td className="w-48 px-6 py-3.5">
                    <div className="h-1.5 w-full rounded-full bg-slate-100">
                      <div
                        className={`h-1.5 rounded-full transition-all ${getBarColor(
                          row.status
                        )}`}
                        style={{ width: `${row.progress}%` }}
                      />
                    </div>
                  </td>
                </tr>
              ))}
              {filteredActivities.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="px-6 py-8 text-center text-xs text-slate-400"
                  >
                    No activities match your current filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
