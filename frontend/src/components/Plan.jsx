import PipelineView from './PipelineView';
import BriefsView from './BriefsView';
import React, { useState } from 'react';
import {
  Plus,
  Store,
  Clock,
  Megaphone,
  ArrowRight,
  Calendar as CalendarIcon,
} from 'lucide-react';

const DAYS_OF_WEEK = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

// November 2026 calendar cells aligned to match the screenshot layout
// (2 leading blank slots, days 1..30, 3 trailing blank slots)
const CALENDAR_CELLS = [
  null,
  null,
  1,
  { day: 2, label: 'Amharic jingle' },
  3,
  4,
  { day: 5, label: 'Tunland ads' },
  6,
  7,
  8,
  { day: 9, label: 'FSR launch' },
  10,
  11,
  12,
  13,
  { day: 14, label: 'Tipper day' },
  15,
  { day: 16, label: 'Service clinic' },
  17,
  { day: 18, label: 'Expo FSR Launch' },
  19,
  { day: 20, label: 'Ev demo week' },
  { day: 21, label: 'Construction expo' },
  22,
  23,
  { day: 24, label: 'Stock clearance' },
  25,
  26,
  { day: 27, label: 'Fleet breakfast' },
  28,
  29,
  30,
  null,
  null,
  null,
];

const DAY_DETAILS = {
  2: {
    heading: '2 November',
    subtitle: '1 thing on the calendar',
    items: [
      {
        id: 201,
        title: 'Amharic radio jingle',
        meta: 'Scheduled · 21:00 slot',
        icon: 'megaphone',
      },
    ],
  },
  5: {
    heading: '5 November',
    subtitle: '1 thing on the calendar',
    items: [
      {
        id: 501,
        title: 'Tunland ads',
        meta: 'Running · Digital & Social',
        icon: 'megaphone',
      },
    ],
  },
  9: {
    heading: '9 November',
    subtitle: '3 things on the calendar',
    items: [
      {
        id: 901,
        title: 'FSR Launch day',
        meta: 'Running · Adama showroom',
        icon: 'store',
      },
      {
        id: 902,
        title: 'Customer Connect callback SLA',
        meta: 'Review · today',
        icon: 'clock',
      },
      {
        id: 903,
        title: 'Amharic radio jingle',
        meta: 'Live · 21:00 slot',
        icon: 'megaphone',
      },
    ],
  },
  14: {
    heading: '14 November',
    subtitle: '1 thing on the calendar',
    items: [
      {
        id: 1401,
        title: 'Tipper day',
        meta: 'Planned · Fleet demo',
        icon: 'store',
      },
    ],
  },
  16: {
    heading: '16 November',
    subtitle: '1 thing on the calendar',
    items: [
      {
        id: 1601,
        title: 'Service clinic',
        meta: 'Planned · Main workshop',
        icon: 'clock',
      },
    ],
  },
  18: {
    heading: '18 November',
    subtitle: '1 thing on the calendar',
    items: [
      {
        id: 1801,
        title: 'Expo FSR Launch',
        meta: 'Running · Millennium Hall',
        icon: 'store',
      },
    ],
  },
  20: {
    heading: '20 November',
    subtitle: '1 thing on the calendar',
    items: [
      {
        id: 2001,
        title: 'Ev demo week',
        meta: 'Planned · Addis showroom',
        icon: 'store',
      },
    ],
  },
  21: {
    heading: '21 November',
    subtitle: '1 thing on the calendar',
    items: [
      {
        id: 2101,
        title: 'Construction expo',
        meta: 'Scheduled · Booth B4',
        icon: 'store',
      },
    ],
  },
  24: {
    heading: '24 November',
    subtitle: '1 thing on the calendar',
    items: [
      {
        id: 2401,
        title: 'Stock clearance',
        meta: 'Planned · Promotion',
        icon: 'megaphone',
      },
    ],
  },
  27: {
    heading: '27 November',
    subtitle: '1 thing on the calendar',
    items: [
      {
        id: 2701,
        title: 'Fleet breakfast',
        meta: 'Planned · Corporate clients',
        icon: 'clock',
      },
    ],
  },
};

function ActivityIcon({ type }) {
  const map = {
    store: Store,
    clock: Clock,
    megaphone: Megaphone,
  };
  const Icon = map[type] || CalendarIcon;
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e8f8ed] text-[#16a34a]">
      <Icon className="h-4 w-4" />
    </span>
  );
}

export default function Plan({ onNewActivity, onOpenActivity }) {
  const [view, setView] = useState('calendar');
  const [selectedDay, setSelectedDay] = useState(9);

  const activeDetails = DAY_DETAILS[selectedDay] || {
    heading: `${selectedDay} November`,
    subtitle: 'No activities scheduled',
    items: [],
  };

  return (
    <div className="space-y-5">
      {/* Header row */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0f172a]">Plan</h1>
          <p className="mt-0.5 text-xs text-slate-500">
            What is scheduled, and what is still a brief.
          </p>

          {/* Segmented control + Month label */}
          <div className="mt-3 flex flex-wrap items-center gap-4">
            <div className="inline-flex rounded-xl border border-slate-200/80 bg-[#edf2ef] p-1">
              {[
                { id: 'calendar', label: 'Calendar' },
                { id: 'pipeline', label: 'Pipeline' },
                { id: 'briefs', label: 'Briefs' },
              ].map((tab) => {
                const active = view === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setView(tab.id)}
                    className={`rounded-lg px-4 py-1.5 text-xs font-medium transition ${
                      active
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <span className="text-xs font-semibold text-slate-900">
              November 2026
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onNewActivity}
          className="inline-flex items-center gap-2 rounded-lg bg-[#16d94b] px-4 py-2.5 text-xs font-semibold text-[#06210e] shadow-sm transition hover:bg-[#12c242]"
        >
          <Plus className="h-4 w-4 stroke-[2.5]" />
          New activity
        </button>
      </div>

      {/* Calendar View */}
      {view === 'calendar' && (
        <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-12">
          {/* Calendar grid card */}
          <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] xl:col-span-9">
            {/* Day headers */}
            <div className="mb-2 grid grid-cols-7 gap-2">
              {DAYS_OF_WEEK.map((d) => (
                <div
                  key={d}
                  className="px-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400"
                >
                  {d}
                </div>
              ))}
            </div>

            {/* Weeks grid */}
            <div className="grid grid-cols-7 gap-2">
              {CALENDAR_CELLS.map((cell, idx) => {
                if (!cell) {
                  return (
                    <div
                      key={`empty-${idx}`}
                      className="h-20 rounded-lg border border-slate-100 bg-white sm:h-24"
                    />
                  );
                }

                const dayNum = typeof cell === 'number' ? cell : cell.day;
                const label = typeof cell === 'object' ? cell.label : null;
                const isSelected = selectedDay === dayNum;

                return (
                  <button
                    key={dayNum}
                    type="button"
                    onClick={() => setSelectedDay(dayNum)}
                    className={`flex h-20 flex-col items-start rounded-lg border p-2 text-left transition sm:h-24 ${
                      isSelected
                        ? 'border-[#16a34a]/70 bg-[#b8dbc5] shadow-sm'
                        : label
                          ? 'border-transparent bg-[#dbe9df] hover:bg-[#cfe3d5]'
                          : 'border-slate-100 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className={`text-[10px] font-medium ${
                        isSelected || label ? 'text-slate-800' : 'text-slate-500'
                      }`}
                    >
                      {dayNum}
                    </span>
                    {label && (
                      <span className="mt-1 line-clamp-2 text-[10px] font-semibold leading-tight text-[#0d3b1e]">
                        {label}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right detail panel */}
          <aside className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] xl:col-span-3">
            <h2 className="text-sm font-bold text-slate-900">
              {activeDetails.heading}
            </h2>
            <p className="mt-0.5 text-[11px] text-slate-400">
              {activeDetails.subtitle}
            </p>

            <div className="mt-4 space-y-3.5">
              {activeDetails.items.length === 0 ? (
                <p className="py-4 text-xs text-slate-400">
                  Nothing scheduled for this day.
                </p>
              ) : (
                activeDetails.items.map((item) => (
                  <div key={item.id} className="flex items-start gap-3">
                    <ActivityIcon type={item.icon} />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-900">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-400">
                        {item.meta}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>

            {activeDetails.items.length > 0 && (
              <button
                type="button"
                onClick={() => onOpenActivity?.(selectedDay)}
                className="mt-5 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-[#16d94b] hover:bg-slate-50"
              >
                <ArrowRight className="h-3.5 w-3.5" />
                Open activity
              </button>
            )}
          </aside>
        </div>
      )}

      {/* Placeholder tabs for Pipeline and Briefs */}
      {view === 'pipeline' && (
        <PipelineView onOpenActivity={onOpenActivity} />
      )}

      {view === 'briefs' && (
        <BriefsView onOpenActivity={onOpenActivity} />
      )}

    </div>
  );
}
