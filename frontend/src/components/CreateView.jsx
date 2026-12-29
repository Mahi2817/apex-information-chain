import React, { useState } from 'react';
import {
  FileText,
  Check,
  ChevronDown,
  Truck,
  Sparkles,
  ArrowUp,
} from 'lucide-react';
import api from '../api';

const TEMPLATES = [
  {
    id: 'product-launch',
    label: 'Product launch post',
    bannerTitle: 'Foton Tuland',
    bannerSubtitle: 'built for the load',
    previewHeading: 'Product Launch Post',
    defaultName: 'Foton Tuland launch — November',
    defaultType: 'Digital campaign',
    defaultMessage:
      'Available now at Bole and Adama showrooms. Financing from 36 months.',
    defaultBudget: '120000',
    defaultChannels: ['Facebook'],
  },
  {
    id: 'roadshow-flyer',
    label: 'Roadshow flyer',
    bannerTitle: 'Foton Roadshow',
    bannerSubtitle: 'coming to your city',
    previewHeading: 'Roadshow Flyer',
    defaultName: 'Foton Roadshow — Adama',
    defaultType: 'Event',
    defaultMessage:
      'Test drive the latest Foton fleet lineup this weekend at Adama showroom.',
    defaultBudget: '185000',
    defaultChannels: ['Print', 'Showroom'],
  },
  {
    id: 'radio-script',
    label: 'Radio script',
    bannerTitle: 'Foton On Air',
    bannerSubtitle: 'built for Ethiopian roads',
    previewHeading: 'Radio Script',
    defaultName: 'Amharic radio jingle — Q4',
    defaultType: 'Radio',
    defaultMessage:
      'Reliable trucks with 36-month financing. Visit Bole or Adama showrooms today.',
    defaultBudget: '95000',
    defaultChannels: ['Radio'],
  },
  {
    id: 'financing-offer',
    label: 'Financing offer',
    bannerTitle: '36-Month Financing',
    bannerSubtitle: 'flexible fleet plans',
    previewHeading: 'Financing Offer',
    defaultName: 'Truck financing 36-month',
    defaultType: 'Campaign',
    defaultMessage:
      'Upgrade your fleet with flexible 36-month financing and fast approval.',
    defaultBudget: '160000',
    defaultChannels: ['Facebook', 'WhatsApp'],
  },
  {
    id: 'showroom-banner',
    label: 'Showroom banner',
    bannerTitle: 'Foton Showroom',
    bannerSubtitle: 'new arrivals in stock',
    previewHeading: 'Showroom Banner',
    defaultName: 'Bole showroom banner refresh',
    defaultType: 'Promotion',
    defaultMessage:
      'Explore our in-stock heavy and light commercial vehicles at Bole showroom.',
    defaultBudget: '75000',
    defaultChannels: ['Showroom', 'Print'],
  },
];

const CHANNELS = ['Facebook', 'WhatsApp', 'Radio', 'Print', 'Showroom'];
const ACTIVITY_TYPES = [
  'Digital campaign',
  'Event',
  'Campaign',
  'Promotion',
  'Radio',
];
const OWNERS = ['Abel A.', 'Yodit M.', 'Hanna Lemma.', 'Mulugeta D.'];

function formatDateLabel(isoDate) {
  if (!isoDate) return '—';
  const date = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
  });
}

function formatBudget(val) {
  const num = Number(val);
  if (!val || Number.isNaN(num)) return 'ETB 0';
  return `ETB ${num.toLocaleString('en-US')}`;
}

export default function CreateView({ onCancel, onSaved }) {
  const [selectedTemplateId, setSelectedTemplateId] = useState('product-launch');
  const [activityName, setActivityName] = useState('Foton Tuland launch — November');
  const [activityType, setActivityType] = useState('Digital campaign');
  const [channels, setChannels] = useState(['Facebook']);
  const [startDate, setStartDate] = useState('2026-12-01');
  const [endDate, setEndDate] = useState('2026-12-20');
  const [budget, setBudget] = useState('120000');
  const [owner, setOwner] = useState('Abel A.');
  const [message, setMessage] = useState(
    'Available now at Bole and Adama showrooms. Financing from 36 months.'
  );
  const [saving, setSaving] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState('');

  // Compact Apex AI state
  const [aiInput, setAiInput] = useState('');
  const [aiMessages, setAiMessages] = useState([
    { role: 'bot', text: 'Hello Abel. How can i help you Today?' },
    { role: 'user', text: 'Design me a Product Launch Post' },
    { role: 'bot', text: 'Your Post it Generated, you can Preview it now.' },
  ]);

  const activeTemplate =
    TEMPLATES.find((t) => t.id === selectedTemplateId) || TEMPLATES[0];

  const handleSelectTemplate = (tpl) => {
    setSelectedTemplateId(tpl.id);
    setActivityName(tpl.defaultName);
    setActivityType(tpl.defaultType);
    setMessage(tpl.defaultMessage);
    setBudget(tpl.defaultBudget);
    setChannels(tpl.defaultChannels);
    setSaveFeedback('');
  };

  const toggleChannel = (ch) => {
    setChannels((prev) =>
      prev.includes(ch) ? prev.filter((item) => item !== ch) : [...prev, ch]
    );
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaveFeedback('');
    try {
      await api.post('/activities', {
        title: activityName,
        type: activityType,
        channels,
        startDate,
        endDate,
        budget: Number(budget) || 0,
        owner,
        message,
        template: selectedTemplateId,
      });
      setSaveFeedback('Activity saved to backend.');
      onSaved?.();
    } catch {
      setSaveFeedback('Saved locally (connect POST /api/activities to persist).');
    } finally {
      setSaving(false);
    }
  };

  const handleAiSend = (text) => {
    const trimmed = (text ?? aiInput).trim();
    if (!trimmed) return;
    setAiMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed },
      {
        role: 'bot',
        text: `Got it — preview updated for "${activeTemplate.previewHeading}".`,
      },
    ]);
    setAiInput('');
  };

  const runsLabel = `${formatDateLabel(startDate)} – ${formatDateLabel(endDate)} ${
    endDate?.slice(0, 4) || '2026'
  }`;

  return (
    <div className="space-y-5">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#0f172a]">Create</h1>
        <p className="mt-0.5 text-xs text-slate-500">
          Pick a template, fill the details once. The preview updates as you type.
        </p>
      </div>

      {/* 3-column workspace */}
      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-12">
        {/* Left: Templates */}
        <section className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)] xl:col-span-2">
          <h2 className="mb-3 text-sm font-semibold text-slate-900">Templates</h2>
          <div className="space-y-2.5">
            {TEMPLATES.map((tpl) => {
              const active = tpl.id === selectedTemplateId;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => handleSelectTemplate(tpl)}
                  className={`flex w-full items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left text-xs font-medium transition ${
                    active
                      ? 'border-[#1e5f3e]/60 bg-[#e6f3ea] text-[#0f3d24]'
                      : 'border-slate-200/80 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#dcfce7] text-[#16a34a]">
                    <FileText className="h-3.5 w-3.5" />
                  </span>
                  <span className="leading-tight">{tpl.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Center: Activity details form */}
        <form
          onSubmit={handleSave}
          className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] xl:col-span-5"
        >
          <h2 className="border-b border-slate-100 pb-3 text-sm font-semibold text-slate-900">
            Activity details
          </h2>

          {/* Vehicle preview badge */}
          <div className="my-4 flex h-24 w-44 items-center justify-center rounded-xl border border-slate-100 bg-gradient-to-br from-slate-50 to-slate-100 text-slate-500">
            <div className="flex flex-col items-center gap-1">
              <Truck className="h-10 w-10 text-slate-700" />
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Foton Tuland
              </span>
            </div>
          </div>

          <div className="space-y-4">
            {/* Activity name */}
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Activity name
              </label>
              <input
                type="text"
                value={activityName}
                onChange={(e) => setActivityName(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-[#16d94b] focus:outline-none"
              />
            </div>

            {/* Type */}
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Type
              </label>
              <div className="relative">
                <select
                  value={activityType}
                  onChange={(e) => setActivityType(e.target.value)}
                  className="w-full appearance-none rounded-lg border border-slate-200 bg-white px-3 py-2 pr-8 text-xs text-slate-900 focus:border-[#16d94b] focus:outline-none"
                >
                  {ACTIVITY_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              </div>
            </div>

            {/* Channels */}
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Channels
              </label>
              <div className="flex flex-wrap gap-2">
                {CHANNELS.map((ch) => {
                  const active = channels.includes(ch);
                  return (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => toggleChannel(ch)}
                      className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
                        active
                          ? 'bg-[#1e5f3e] text-white'
                          : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {ch}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Start / End */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Start
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-[#16d94b] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  End
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-[#16d94b] focus:outline-none"
                />
              </div>
            </div>

            {/* Budget */}
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Budget (ETB)
              </label>
              <input
                type="number"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-[#16d94b] focus:outline-none"
              />
            </div>

            {/* Owner */}
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Owner
              </label>
              <div className="relative">
                <select
                  value={owner}
                  onChange={(e) => setOwner(e.target.value)}
                  className="w-full appearance-none rounded-lg border border-slate-200 bg-white px-3 py-2 pr-8 text-xs text-slate-900 focus:border-[#16d94b] focus:outline-none"
                >
                  {OWNERS.map((person) => (
                    <option key={person} value={person}>
                      {person}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Message
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-[#16d94b] focus:outline-none"
              />
            </div>

            {saveFeedback && (
              <p className="text-[11px] font-medium text-[#15803d]">
                {saveFeedback}
              </p>
            )}

            {/* Footer buttons */}
            <div className="flex items-center justify-end gap-4 pt-2">
              <button
                type="button"
                onClick={onCancel}
                className="text-xs font-semibold text-[#1e5f3e] hover:underline"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#16d94b] px-4 py-2 text-xs font-semibold text-[#06210e] shadow-sm transition hover:bg-[#12c242] disabled:opacity-60"
              >
                <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                {saving ? 'Saving...' : 'Save activity'}
              </button>
            </div>
          </div>
        </form>

        {/* Right: Preview + Apex AI widget */}
        <div className="space-y-5 xl:col-span-5">
          {/* Live Preview Card */}
          <section className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <h2 className="border-b border-slate-100 pb-3 text-sm font-semibold text-slate-900">
              Preview
            </h2>

            {/* Green gradient banner */}
            <div
              className="mt-4 flex h-32 items-center justify-between overflow-hidden rounded-xl px-5 text-white"
              style={{
                background:
                  'linear-gradient(125deg, #1b5e3a 0%, #24784a 55%, #16492d 100%)',
              }}
            >
              <div>
                <p className="text-lg font-extrabold leading-tight">
                  {activeTemplate.bannerTitle}
                </p>
                <p className="mt-0.5 text-[11px] text-emerald-100/90">
                  {activeTemplate.bannerSubtitle}
                </p>
              </div>
              <div className="flex h-20 w-24 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm">
                <Truck className="h-11 w-11 text-white" />
              </div>
            </div>

            <div className="mt-4">
              <h3 className="text-sm font-bold text-slate-900">
                {activeTemplate.previewHeading}
              </h3>
              <p className="mt-1 text-xs text-slate-500">{message}</p>

              {/* Channel pills */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {['Facebook', 'WhatsApp', 'Showroom'].map((ch) => {
                  const isActive = channels.includes(ch);
                  return (
                    <span
                      key={ch}
                      className={`rounded-full px-3 py-1 text-[10px] font-medium ${
                        isActive
                          ? 'bg-[#1e5f3e] text-white'
                          : 'border border-slate-200 bg-white text-slate-600'
                      }`}
                    >
                      {ch}
                    </span>
                  );
                })}
              </div>

              <dl className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs">
                <div className="flex gap-2">
                  <dt className="w-14 text-slate-400">Budget</dt>
                  <dd className="font-bold text-slate-900">
                    {formatBudget(budget)}
                  </dd>
                </div>
                <div className="flex gap-2">
                  <dt className="w-14 text-slate-400">Runs</dt>
                  <dd className="font-bold text-slate-900">{runsLabel}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="w-14 text-slate-400">Owner</dt>
                  <dd className="font-bold text-slate-900">{owner}</dd>
                </div>
              </dl>
            </div>
          </section>

          {/* Apex AI Chat Box */}
          <section className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <div className="flex items-center justify-between bg-[#1e5f3e] px-4 py-3 text-white">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#16d94b]/20 text-[#22e55f]">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-bold leading-none">Apex AI</p>
                  <p className="mt-0.5 text-[10px] text-emerald-100/80">
                    Answers about campaigns, leads and stock
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-2.5 p-4">
              {aiMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${
                    msg.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-lg px-3 py-2 text-[11px] ${
                      msg.role === 'user'
                        ? 'bg-[#1e5f3e] text-white'
                        : 'bg-[#f1f5f2] text-slate-700'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Quick chips */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {['Overdue follow-ups', 'Demand vs stock'].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => handleAiSend(chip)}
                    className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-medium text-slate-600 hover:bg-slate-50"
                  >
                    {chip}
                  </button>
                ))}
              </div>

              {/* Input */}
              <div className="flex items-center gap-2 pt-2">
                <input
                  type="text"
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAiSend()}
                  placeholder="Ask Apex AI..."
                  className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:border-[#16d94b] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleAiSend()}
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1e5f3e] text-white transition hover:bg-[#174d32]"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
