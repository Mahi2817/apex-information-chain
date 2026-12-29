import React, { useState, useMemo } from 'react';
import {
  Search,
  FileText,
  CheckCircle2,
  Calendar,
  Rocket,
  BarChart3,
  Check,
  AlertTriangle,
  Clock,
  Wallet,
} from 'lucide-react';

const STAGES = [
  {
    id: 'brief',
    label: 'BRIEF',
    count: 2,
    icon: FileText,
    cards: [
      {
        id: 'b1',
        title: 'Ev demo drive week',
        owner: 'Mulugeta D.',
        date: 'no date yet',
        tag: 'Event',
        budget: 'ETB 140,000',
      },
    ],
  },
  {
    id: 'approved',
    label: 'APPROVED',
    count: 2,
    icon: CheckCircle2,
    cards: [
      {
        id: 'a1',
        title: 'Truck financing 36-month',
        owner: 'Abel A.',
        date: 'from 26 Oct',
        tag: 'Campaign',
        budget: 'ETB 160,000',
      },
    ],
  },
  {
    id: 'scheduled',
    label: 'SCHEDULED',
    count: 2,
    icon: Calendar,
    cards: [
      {
        id: 's1',
        title: 'Addis construction expo',
        owner: 'Abel A.',
        date: '21-23 Nov',
        tag: 'Event',
        budget: 'ETB 210,000',
      },
    ],
  },
  {
    id: 'running',
    label: 'RUNNING',
    count: 2,
    icon: Rocket,
    cards: [
      {
        id: 'r1',
        title: 'Foton FSR launch — Bole',
        owner: 'Abel A.',
        date: '09-29 Nov',
        tag: 'Digital',
        budget: 'ETB 180,000',
      },
    ],
  },
  {
    id: 'review',
    label: 'REVIEW',
    count: 1,
    icon: BarChart3,
    cards: [
      {
        id: 'rv1',
        title: 'Tipper fleet day — Adama',
        owner: 'Yodit M.',
        date: '14-15 Nov',
        tag: 'Event',
        budget: 'ETB 95,000',
      },
    ],
  },
  {
    id: 'done',
    label: 'DONE',
    count: 2,
    icon: Check,
    cards: [
      {
        id: 'd1',
        title: 'Adama showroom relaunch',
        owner: 'Hanna Lemma',
        date: '26-27 Sep',
        tag: 'Event',
        budget: 'ETB 145,000',
      },
    ],
  },
];

const BLOCKED_ITEMS = [
  {
    id: 'bl1',
    title: 'Tunland double-cab promo',
    reason: 'Needs a new end date · H. Lemma',
    wait: 'Waiting 14 days',
    icon: AlertTriangle,
  },
  {
    id: 'bl2',
    title: 'Service clinic Bole',
    reason: 'Waiting on the workshop slot',
    wait: 'Waiting 9 days',
    icon: Clock,
  },
  {
    id: 'bl3',
    title: 'Ev demo drive week',
    reason: 'Budget not yet approved',
    wait: 'Waiting 6 days',
    icon: Wallet,
  },
];

const VALUE_BY_STAGE = [
  { stage: 'Brief', cards: 4, value: 'ETB 320,000', share: 26 },
  { stage: 'Approved', cards: 3, value: 'ETB 240,000', share: 19 },
  { stage: 'Scheduled', cards: 5, value: 'ETB 430,000', share: 34 },
  { stage: 'Running', cards: 6, value: 'ETB 620,000', share: 48 },
  { stage: 'Review', cards: 3, value: 'ETB 285,000', share: 23 },
  { stage: 'Done', cards: 3, value: 'ETB 415,000', share: 32 },
];

export default function PipelineView({ onOpenActivity }) {
  const [query, setQuery] = useState('');

  const filteredStages = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return STAGES;
    return STAGES.map((stage) => ({
      ...stage,
      cards: stage.cards.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.owner.toLowerCase().includes(q) ||
          c.tag.toLowerCase().includes(q)
      ),
    }));
  }, [query]);

  return (
    <div className="space-y-5">
      {/* Search bar */}
      <div className="relative max-w-xs">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search pipeline..."
          className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-800 placeholder-slate-400 focus:border-[#16d94b] focus:outline-none"
        />
      </div>

      {/* Activity pipeline board */}
      <section className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <div className="mb-4">
          <h2 className="text-sm font-semibold text-slate-900">Activity pipeline</h2>
          <p className="text-[11px] text-slate-400">Click any card to open the activity</p>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {filteredStages.map((stage) => {
            const Icon = stage.icon;
            return (
              <div
                key={stage.id}
                className="flex flex-col rounded-xl border border-slate-200/70 bg-[#f7faf8] p-2.5"
              >
                {/* Column header */}
                <div className="mb-2.5 flex items-center justify-between px-1">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-600">
                    <Icon className="h-3.5 w-3.5 text-[#16a34a]" />
                    {stage.label}
                  </div>
                  <span className="text-[10px] font-semibold text-slate-400">
                    {stage.count}
                  </span>
                </div>

                {/* Cards */}
                <div className="space-y-2.5">
                  {stage.cards.length === 0 ? (
                    <div className="rounded-lg border border-dashed border-slate-200 bg-white/60 px-3 py-4 text-center text-[10px] text-slate-400">
                      No matches
                    </div>
                  ) : (
                    stage.cards.map((card) => (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() => onOpenActivity?.(card)}
                        className="w-full rounded-lg border border-slate-200/80 bg-white p-3 text-left shadow-[0_1px_2px_rgba(0,0,0,0.02)] transition hover:border-[#16d94b]"
                      >
                        <p className="text-xs font-semibold leading-snug text-slate-900">
                          {card.title}
                        </p>
                        <p className="mt-1 text-[10px] text-slate-400">
                          {card.owner} · {card.date}
                        </p>
                        <div className="mt-3 flex items-center justify-between gap-2">
                          <span className="rounded-full bg-[#e8f8ed] px-2 py-0.5 text-[10px] font-medium text-[#15803d]">
                            {card.tag}
                          </span>
                          <span className="text-[10px] font-bold text-[#0f5132]">
                            {card.budget}
                          </span>
                        </div>
                      </button>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom row: Blocked & waiting + Value by stage */}
      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-12">
        {/* Blocked & waiting */}
        <section className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] xl:col-span-8">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-sm font-semibold text-slate-900">Blocked &amp; waiting</h2>
            <p className="text-[11px] text-slate-400">3 activities hold a decision</p>
          </div>

          <div className="divide-y divide-slate-100">
            {BLOCKED_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-4 py-3.5 last:pb-0"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e8f8ed] text-[#16a34a]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-slate-900">{item.title}</p>
                      <p className="text-[11px] text-slate-400">{item.reason}</p>
                    </div>
                  </div>
                  <span className="whitespace-nowrap text-[11px] font-semibold text-amber-700">
                    {item.wait}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Value by stage */}
        <section className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] xl:col-span-4">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-sm font-semibold text-slate-900">Value by stage</h2>
            <p className="text-[11px] text-slate-400">Where the budget sits</p>
          </div>

          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  <th className="py-2 pr-2">Stage</th>
                  <th className="px-2 py-2">Cards</th>
                  <th className="px-2 py-2">Value</th>
                  <th className="py-2 pl-2">Share</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {VALUE_BY_STAGE.map((row) => (
                  <tr key={row.stage}>
                    <td className="py-3 pr-2 font-semibold text-slate-900">
                      {row.stage}
                    </td>
                    <td className="px-2 py-3 text-slate-500">{row.cards}</td>
                    <td className="whitespace-nowrap px-2 py-3 text-slate-600">
                      {row.value}
                    </td>
                    <td className="w-24 py-3 pl-2">
                      <div className="h-1.5 w-full rounded-full bg-slate-100">
                        <div
                          className="h-1.5 rounded-full bg-[#1e5f3e]"
                          style={{ width: `${row.share}%` }}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
