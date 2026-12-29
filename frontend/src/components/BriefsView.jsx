import React, { useState, useMemo } from 'react';
import {
  Search,
  ChevronDown,
  ArrowRight,
  Check,
  Megaphone,
  Store,
} from 'lucide-react';

const STATUS_FILTERS = [
  { id: 'draft', label: 'Draft' },
  { id: 'in_review', label: 'Awaiting approval' },
  { id: 'approved', label: 'Approved' },
  { id: 'changes_asked', label: 'Changes asked' },
];

const INITIAL_BRIEFS = [
  {
    id: 'br1',
    title: 'FSR launch — November',
    panelTitle: 'FSR launch ( November )',
    activity: 'Digital campaign',
    owner: 'Abel A.',
    due: '20 Nov',
    statusKey: 'in_review',
    statusLabel: 'In review',
    ready: 78,
    vehicle: 'Foton FSR',
    budget: 'ETB 180,000',
    runs: '09 – 29 Nov 2026',
    approver: 'Hanna Lemma.',
    channels: [
      { label: 'Facebook', active: true },
      { label: 'WhatsApp', active: true },
      { label: 'Radio', active: false },
      { label: 'Showroom', active: false },
    ],
  },
  {
    id: 'br2',
    title: 'Ev demo drive week',
    panelTitle: 'Ev demo drive week',
    activity: 'Event',
    owner: 'Mulugeta D.',
    due: '22 Nov',
    statusKey: 'draft',
    statusLabel: 'Draft',
    ready: 34,
    vehicle: 'Foton EV Truck',
    budget: 'ETB 140,000',
    runs: '20 – 26 Nov 2026',
    approver: 'Hanna Lemma.',
    channels: [
      { label: 'Showroom', active: true },
      { label: 'WhatsApp', active: true },
      { label: 'Radio', active: false },
    ],
  },
  {
    id: 'br3',
    title: 'Construction expo stand',
    panelTitle: 'Construction expo stand',
    activity: 'Event',
    owner: 'Abel A.',
    due: '19 Nov',
    statusKey: 'in_review',
    statusLabel: 'In review',
    ready: 66,
    vehicle: 'Foton Tipper',
    budget: 'ETB 210,000',
    runs: '21 – 23 Nov 2026',
    approver: 'Hanna Lemma.',
    channels: [
      { label: 'Showroom', active: true },
      { label: 'Facebook', active: true },
      { label: 'Radio', active: false },
    ],
  },
  {
    id: 'br4',
    title: 'Financing 36-month sheet',
    panelTitle: 'Financing 36-month sheet',
    activity: 'Campaign',
    owner: 'Hanna Lemma.',
    due: '24 Nov',
    statusKey: 'approved',
    statusLabel: 'Approved',
    ready: 100,
    vehicle: 'All Fleet Models',
    budget: 'ETB 160,000',
    runs: '24 Nov – 31 Dec 2026',
    approver: 'Dawit Bekele',
    channels: [
      { label: 'WhatsApp', active: true },
      { label: 'Facebook', active: true },
      { label: 'Showroom', active: true },
    ],
  },
  {
    id: 'br5',
    title: 'Stock clearance Adama',
    panelTitle: 'Stock clearance Adama',
    activity: 'Promotion',
    owner: 'Yodit M.',
    due: '21 Nov',
    statusKey: 'changes_asked',
    statusLabel: 'Changes asked',
    ready: 48,
    vehicle: 'Foton Tunland',
    budget: 'ETB 95,000',
    runs: '24 – 30 Nov 2026',
    approver: 'Hanna Lemma.',
    channels: [
      { label: 'Radio', active: true },
      { label: 'Showroom', active: true },
      { label: 'Facebook', active: false },
    ],
  },
  {
    id: 'br6',
    title: 'Broker referral push',
    panelTitle: 'Broker referral push',
    activity: 'Campaign',
    owner: 'Hanna Lemma.',
    due: '27 Nov',
    statusKey: 'draft',
    statusLabel: 'Draft',
    ready: 22,
    vehicle: 'Foton Truck',
    budget: 'ETB 75,000',
    runs: '01 – 15 Dec 2026',
    approver: 'Dawit Bekele',
    channels: [
      { label: 'WhatsApp', active: true },
      { label: 'Radio', active: false },
    ],
  },
];

const INITIAL_QUEUE = [
  {
    id: 'br1',
    title: 'FSR launch — November',
    meta: 'Abel A. · submitted 12 Nov · Digital campaign',
    icon: 'megaphone',
  },
  {
    id: 'br3',
    title: 'Construction expo stand',
    meta: 'Abel A. · submitted 14 Nov · Event',
    icon: 'store',
  },
];

export default function BriefsView({ onOpenActivity }) {
  const [briefs, setBriefs] = useState(INITIAL_BRIEFS);
  const [queue, setQueue] = useState(INITIAL_QUEUE);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('in_review');
  const [ownerFilter, setOwnerFilter] = useState('all');
  const [selectedId, setSelectedId] = useState('br1');

  const owners = useMemo(
    () => Array.from(new Set(briefs.map((b) => b.owner))),
    [briefs]
  );

  const filteredBriefs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return briefs.filter((b) => {
      const matchesQuery =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.activity.toLowerCase().includes(q) ||
        b.owner.toLowerCase().includes(q);
      const matchesOwner = ownerFilter === 'all' || b.owner === ownerFilter;
      return matchesQuery && matchesOwner;
    });
  }, [briefs, query, ownerFilter]);

  const selectedBrief =
    briefs.find((b) => b.id === selectedId) || briefs[0];

  const handleApprove = (id) => {
    setBriefs((prev) =>
      prev.map((b) =>
        b.id === id
          ? { ...b, statusKey: 'approved', statusLabel: 'Approved', ready: 100 }
          : b
      )
    );
    setQueue((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAskChanges = (id) => {
    setBriefs((prev) =>
      prev.map((b) =>
        b.id === id
          ? { ...b, statusKey: 'changes_asked', statusLabel: 'Changes asked' }
          : b
      )
    );
    setQueue((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-5">
      {/* Search + status chips + owner filter */}
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="relative w-full max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search briefs..."
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-800 placeholder-slate-400 focus:border-[#16d94b] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {STATUS_FILTERS.map((f) => {
            const active = statusFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setStatusFilter(f.id)}
                className={`rounded-full px-3.5 py-1.5 text-[11px] font-medium transition ${
                  active
                    ? 'bg-[#1e5f3e] text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <div className="relative">
          <select
            value={ownerFilter}
            onChange={(e) => setOwnerFilter(e.target.value)}
            className="appearance-none rounded-lg border border-slate-200 bg-white py-1.5 pl-3 pr-8 text-[11px] font-medium text-slate-700 focus:border-[#16d94b] focus:outline-none"
          >
            <option value="all">Owner: all</option>
            {owners.map((owner) => (
              <option key={owner} value={owner}>
                {owner}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
        </div>
      </div>

      {/* Main grid: Activity briefs table (8 cols) + Selected brief card (4 cols) */}
      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-12">
        {/* Table card */}
        <section className="rounded-xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)] xl:col-span-9">
          <div className="border-b border-slate-100 px-5 py-4">
            <h2 className="text-sm font-semibold text-slate-900">Activity briefs</h2>
            <p className="mt-0.5 text-[11px] text-slate-400">
              11 records · sorted by due date
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  <th className="px-5 py-3">Brief</th>
                  <th className="px-3 py-3">Activity</th>
                  <th className="px-3 py-3">Owner</th>
                  <th className="px-3 py-3">Due</th>
                  <th className="px-3 py-3">Status</th>
                  <th className="px-5 py-3">Ready</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredBriefs.map((row) => {
                  const isSelected = row.id === selectedBrief?.id;
                  const isChanges = row.statusKey === 'changes_asked';
                  return (
                    <tr
                      key={row.id}
                      onClick={() => setSelectedId(row.id)}
                      className={`cursor-pointer transition ${
                        isSelected ? 'bg-[#f4faf6]' : 'hover:bg-slate-50/70'
                      }`}
                    >
                      <td className="whitespace-nowrap px-5 py-3.5 font-semibold text-slate-900">
                        {row.title}
                      </td>
                      <td className="whitespace-nowrap px-3 py-3.5 text-slate-500">
                        {row.activity}
                      </td>
                      <td className="whitespace-nowrap px-3 py-3.5 text-slate-600">
                        {row.owner}
                      </td>
                      <td className="whitespace-nowrap px-3 py-3.5 text-slate-500">
                        {row.due}
                      </td>
                      <td className="whitespace-nowrap px-3 py-3.5">
                        <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-medium text-slate-700">
                          {row.statusLabel}
                        </span>
                      </td>
                      <td className="w-36 px-5 py-3.5">
                        <div className="h-1.5 w-full rounded-full bg-slate-100">
                          <div
                            className={`h-1.5 rounded-full transition-all ${
                              isChanges ? 'bg-amber-500' : 'bg-[#1e5f3e]'
                            }`}
                            style={{ width: `${row.ready}%` }}
                          />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Right detail card */}
        {selectedBrief && (
          <aside className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] xl:col-span-3">
            <h2 className="text-sm font-bold text-slate-900">
              {selectedBrief.panelTitle}
            </h2>

            <div className="mt-4 border-t border-slate-100 pt-3">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                The ask
              </p>

              <dl className="mt-2.5 space-y-2 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-slate-400">Vehicle</dt>
                  <dd className="font-semibold text-slate-900">
                    {selectedBrief.vehicle}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-slate-400">Budget</dt>
                  <dd className="font-semibold text-slate-900">
                    {selectedBrief.budget}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-slate-400">Runs</dt>
                  <dd className="font-semibold text-slate-900">
                    {selectedBrief.runs}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-slate-400">Approver</dt>
                  <dd className="font-semibold text-slate-900">
                    {selectedBrief.approver}
                  </dd>
                </div>
              </dl>

              {/* Channel pills */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {selectedBrief.channels.map((ch) => (
                  <span
                    key={ch.label}
                    className={`rounded-full px-2.5 py-1 text-[10px] font-medium ${
                      ch.active
                        ? 'bg-[#1e5f3e] text-white'
                        : 'border border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    {ch.label}
                  </span>
                ))}
              </div>

              {/* Action buttons */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onOpenActivity?.(selectedBrief)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                  Open activity
                </button>
                <button
                  type="button"
                  onClick={() => handleApprove(selectedBrief.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#16d94b] px-3.5 py-2 text-xs font-semibold text-[#06210e] shadow-sm transition hover:bg-[#12c242]"
                >
                  <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                  Approve
                </button>
              </div>
            </div>
          </aside>
        )}
      </div>

      {/* Bottom Approval queue */}
      <section className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <div className="border-b border-slate-100 pb-3">
          <h2 className="text-sm font-semibold text-slate-900">Approval queue</h2>
          <p className="text-[11px] text-slate-400">
            {queue.length} brief{queue.length === 1 ? '' : 's'}{' '}
            {queue.length === 1 ? 'is' : 'are'} waiting on you
          </p>
        </div>

        <div className="divide-y divide-slate-100">
          {queue.length === 0 ? (
            <p className="py-4 text-xs text-slate-400">
              All briefs in your queue have been reviewed.
            </p>
          ) : (
            queue.map((item) => {
              const Icon = item.icon === 'store' ? Store : Megaphone;
              return (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-4 py-3.5 last:pb-0"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e8f8ed] text-[#16a34a]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-slate-900">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-slate-400">{item.meta}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => handleAskChanges(item.id)}
                      className="text-xs font-semibold text-[#1e5f3e] hover:underline"
                    >
                      Ask for changes
                    </button>
                    <button
                      type="button"
                      onClick={() => handleApprove(item.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#16d94b] px-3.5 py-2 text-xs font-semibold text-[#06210e] shadow-sm transition hover:bg-[#12c242]"
                    >
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                      Approve
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
