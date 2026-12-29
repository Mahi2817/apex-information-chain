import React, { useState } from 'react';
import {
  ChevronDown,
  Gift,
  Flame,
  Coins,
  Award,
  Check,
  Clock,
  Lock,
  Rocket,
  Crown,
  Sparkles,
  Calendar,
  Trophy,
} from 'lucide-react';

const INITIAL_REWARDS = [
  {
    id: 'rw1',
    title: 'ETB 500 airtime top-up',
    subtitle: 'Level 3 · claim it now',
    status: 'claimable',
    icon: Gift,
  },
  {
    id: 'rw2',
    title: 'Foton product masterclass',
    subtitle: 'Level 4 · booked for you',
    status: 'unlocked',
    icon: Rocket,
  },
  {
    id: 'rw3',
    title: 'Top of the board badge',
    subtitle: 'Level 4 · finished week 41',
    status: 'unlocked',
    icon: Crown,
  },
  {
    id: 'rw4',
    title: 'ETB 1,500 showroom bonus',
    subtitle: 'Needs 520 XP to Level 5',
    status: 'locked',
    icon: Gift,
  },
  {
    id: 'rw5',
    title: 'Extra leave day',
    subtitle: 'Level 6 · season reward',
    status: 'locked',
    icon: Sparkles,
  },
  {
    id: 'rw6',
    title: 'Dealer conference seat',
    subtitle: 'Level 8 · Addis Ababa',
    status: 'locked',
    icon: Trophy,
  },
];

const CONVERSION_RATES = [
  {
    label: 'Inquiry → qualified',
    you: 92,
    team: 84,
    delta: '+8 pts',
    barColor: 'bg-[#1e5f3e]',
  },
  {
    label: 'Qualified → demo',
    you: 46,
    team: 38,
    delta: '+8 pts',
    barColor: 'bg-[#1e5f3e]',
  },
  {
    label: 'Demo → quote',
    you: 71,
    team: 66,
    delta: '+5 pts',
    barColor: 'bg-[#1e5f3e]',
  },
  {
    label: 'Quote → deal won',
    you: 24,
    team: 22,
    delta: '+2 pts',
    barColor: 'bg-amber-500',
  },
];

const WEEK_DAYS = [
  { day: 'M', state: 'done' },
  { day: 'T', state: 'done' },
  { day: 'W', state: 'done' },
  { day: 'T', state: 'done' },
  { day: 'F', state: 'today' },
  { day: 'S', state: 'done' },
  { day: 'S', state: 'pending' },
];

const BADGES = [
  { id: 'bg1', label: 'First Launch', earned: true },
  { id: 'bg2', label: 'Lead Hunter', earned: true },
  { id: 'bg3', label: 'Streak 10d', earned: true },
  { id: 'bg4', label: 'Expo Ready', earned: true },
  { id: 'bg5', label: 'Quick Reply', earned: true },
];

const LEADERBOARD = [
  { rank: 1, name: 'Hanna Lemma', level: 5, xp: '2,810 XP' },
  { rank: 2, name: 'Abel A. (You)', level: 4, xp: '2,480 XP' },
  { rank: 3, name: 'Yodit M.', level: 4, xp: '2,190 XP' },
];

export default function PerformanceView() {
  const [period, setPeriod] = useState('Nov 2026');
  const [rewards, setRewards] = useState(INITIAL_REWARDS);

  const claimableCount = rewards.filter((r) => r.status === 'claimable').length;
  const unlockedCount = rewards.filter((r) => r.status === 'unlocked').length;

  const handleClaimReward = (id) => {
    setRewards((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'unlocked' } : r))
    );
  };

  const handleClaimAll = () => {
    setRewards((prev) =>
      prev.map((r) => (r.status === 'claimable' ? { ...r, status: 'unlocked' } : r))
    );
  };

  return (
    <div className="space-y-5">
      {/* Header row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold tracking-tight text-[#0f172a]">
          Performance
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
            onClick={handleClaimAll}
            disabled={claimableCount === 0}
            className="inline-flex items-center gap-2 rounded-lg bg-[#16d94b] px-4 py-2 text-xs font-semibold text-[#06210e] shadow-sm transition hover:bg-[#12c242] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Gift className="h-3.5 w-3.5 stroke-[2.2]" />
            {claimableCount > 0 ? `Claim ${claimableCount} rewards` : 'All claimed'}
          </button>
        </div>
      </div>

      {/* Top row: Dark XP Hero (8 cols) + This week card (4 cols) */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* XP Hero */}
        <section className="rounded-2xl bg-[#141715] p-6 text-white shadow-sm xl:col-span-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#22e55f]">
                LEVEL 4 · DEAL DRIVER
              </p>
              <p className="mt-1 text-3xl font-extrabold tracking-tight">
                2,480 XP
              </p>
              <p className="mt-1 text-xs text-slate-400">
                520 XP to Level 5 · Senior Campaign Lead
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-center">
              <Trophy className="mx-auto h-4 w-4 text-[#22e55f]" />
              <p className="mt-1 text-[10px] text-slate-400">Next reward</p>
              <p className="mt-0.5 text-xs font-semibold text-white">
                ETB 1,500 showroom bonus
              </p>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-white/15">
            <div
              className="h-full rounded-full bg-[#16d94b]"
              style={{ width: '82%' }}
            />
          </div>

          {/* Stats footer */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2">
                <Flame className="h-4 w-4 text-[#22e55f]" />
                <div>
                  <p className="font-bold text-white">12 days</p>
                  <p className="text-[10px] text-slate-400">Current streak</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Coins className="h-4 w-4 text-[#22e55f]" />
                <div>
                  <p className="font-bold text-white">8,940</p>
                  <p className="text-[10px] text-slate-400">Points in the bank</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-[#22e55f]" />
                <div>
                  <p className="font-bold text-white">7 of 12</p>
                  <p className="text-[10px] text-slate-400">Badges earned</p>
                </div>
              </div>
            </div>

            <span className="rounded-md bg-white/10 px-2.5 py-1 text-[10px] text-slate-300">
              Season 4 · ends 30 Nov
            </span>
          </div>
        </section>

        {/* This week */}
        <section className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] xl:col-span-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">This week</h2>
            <p className="mt-0.5 text-[11px] text-slate-400">
              +180 XP · best streak 21 days
            </p>

            <div className="mt-5 grid grid-cols-7 gap-1.5 text-center">
              {WEEK_DAYS.map((d, idx) => (
                <div key={idx} className="flex flex-col items-center gap-1.5">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                      d.state === 'done'
                        ? 'bg-[#16d94b] text-white'
                        : d.state === 'today'
                        ? 'border-2 border-[#16d94b] bg-[#e8f8ed] text-[#15803d]'
                        : 'bg-slate-100 text-slate-400'
                    }`}
                  >
                    {d.state === 'done' && <Check className="h-4 w-4 stroke-[2.8]" />}
                    {d.state === 'today' && <Clock className="h-3.5 w-3.5" />}
                  </div>
                  <span className="text-[10px] text-slate-400">{d.day}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold text-slate-800">Weekly goal</span>
              <span className="text-slate-400">3 of 5 activities logged</span>
            </div>
            <div className="mt-2 h-1.5 w-full rounded-full bg-slate-100">
              <div
                className="h-1.5 rounded-full bg-[#1e5f3e]"
                style={{ width: '60%' }}
              />
            </div>
          </div>
        </section>
      </div>

      {/* Middle row: Rewards (5 cols) + Conversion rates (7 cols) */}
      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-12">
        {/* Rewards */}
        <section className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] xl:col-span-5">
          <div className="mb-4">
            <h2 className="text-sm font-semibold text-slate-900">Rewards</h2>
            <p className="text-[11px] text-slate-400">
              {claimableCount} claimable · {unlockedCount} unlocked
            </p>
          </div>

          <div className="space-y-2.5">
            {rewards.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/70 bg-[#fafdfb] px-3.5 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#e8f8ed] text-[#16a34a]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-slate-900">
                        {item.title}
                      </p>
                      <p className="text-[10px] text-slate-400">{item.subtitle}</p>
                    </div>
                  </div>

                  {item.status === 'claimable' && (
                    <button
                      type="button"
                      onClick={() => handleClaimReward(item.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#16d94b] px-3 py-1.5 text-xs font-semibold text-[#06210e] shadow-sm transition hover:bg-[#12c242]"
                    >
                      <Gift className="h-3.5 w-3.5" />
                      Claim
                    </button>
                  )}

                  {item.status === 'unlocked' && (
                    <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-medium text-slate-600">
                      Unlocked <Lock className="h-3 w-3 text-slate-400" />
                    </span>
                  )}

                  {item.status === 'locked' && (
                    <span className="text-[11px] font-medium text-slate-400">
                      Locked
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Conversion rates */}
        <section className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] xl:col-span-7">
          <div className="mb-5">
            <h2 className="text-sm font-semibold text-slate-900">
              Conversion rates
            </h2>
            <p className="text-[11px] text-slate-400">
              Your funnel against the team average
            </p>
          </div>

          <div className="space-y-5">
            {CONVERSION_RATES.map((row) => (
              <div key={row.label}>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-900">{row.label}</span>
                  <div className="flex items-center gap-2 text-[11px]">
                    <span className="font-bold text-slate-900">you {row.you}%</span>
                    <span className="text-slate-400">team {row.team}%</span>
                    <span className="font-medium text-[#16a34a]">
                      ↑ {row.delta} →
                    </span>
                  </div>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100">
                  <div
                    className={`h-2 rounded-full ${row.barColor}`}
                    style={{ width: `${row.you}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Bottom row: Badges + Team leaderboard */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <section className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] xl:col-span-7">
          <h2 className="text-sm font-semibold text-slate-900">Badges</h2>
          <p className="text-[11px] text-slate-400">
            7 of 12 earned · three left this season
          </p>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {BADGES.map((badge) => (
              <div
                key={badge.id}
                className="flex flex-col items-center rounded-xl border border-slate-200/70 bg-[#fafdfb] px-2 py-3.5 text-center"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e8f8ed] text-[#16a34a]">
                  <Award className="h-4 w-4" />
                </span>
                <span className="mt-2 text-[11px] font-medium text-slate-700">
                  {badge.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] xl:col-span-5">
          <h2 className="text-sm font-semibold text-slate-900">
            Team leaderboard
          </h2>
          <p className="text-[11px] text-slate-400">
            November · you are 2nd of 7
          </p>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  <th className="py-2 pr-2">#</th>
                  <th className="px-2 py-2">Member</th>
                  <th className="px-2 py-2">Level</th>
                  <th className="py-2 pl-2 text-right">XP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {LEADERBOARD.map((row) => (
                  <tr key={row.rank}>
                    <td className="py-2.5 pr-2 font-semibold text-slate-500">
                      {row.rank}
                    </td>
                    <td className="px-2 py-2.5 font-semibold text-slate-900">
                      {row.name}
                    </td>
                    <td className="px-2 py-2.5 text-slate-500">Lv {row.level}</td>
                    <td className="py-2.5 pl-2 text-right font-bold text-[#1e5f3e]">
                      {row.xp}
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
