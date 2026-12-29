import React, { useMemo, useState } from 'react';
import {
  Database,
  UserPlus,
  Search,
  ChevronDown,
  PhoneCall,
  CalendarPlus,
  Clock,
  X,
} from 'lucide-react';
import api from '../api';

const INITIAL_CUSTOMERS = [
  {
    id: 'c1',
    name: 'Kebede Worku',
    since: '2024',
    phone: '+251 911 452 330',
    city: 'Addis Ababa',
    vehicle: 'Foton Truck',
    source: 'APEX Connect',
    refCode: 'VC-2WBCJ6',
    status: 'Customer',
    value: 'ETB 3.8M',
    lastTouch: '17 Nov 2026',
    timeline: [
      {
        id: 't1',
        date: '17 Nov',
        text: 'Call · finance quote sent',
        actor: 'Abel A.',
      },
      {
        id: 't2',
        date: '14 Nov',
        text: 'Inquiry from website',
        actor: 'Connect',
      },
      {
        id: 't3',
        date: '09 Nov',
        text: 'Test drive at Bole',
        actor: 'Yodit M.',
      },
    ],
  },
  {
    id: 'c2',
    name: 'Al-Amoud Contracting',
    since: '2023',
    phone: '+251 911 220 774',
    city: 'Adama',
    vehicle: 'Foton Tipper',
    source: 'Referral',
    refCode: 'VC-8K4P1',
    status: 'Customer',
    value: 'ETB 6.2M',
    lastTouch: '15 Nov 2026',
    timeline: [
      {
        id: 't4',
        date: '15 Nov',
        text: 'Fleet renewal call completed',
        actor: 'Hanna Lemma.',
      },
      {
        id: 't5',
        date: '02 Nov',
        text: 'Service clinic booking confirmed',
        actor: 'Abel A.',
      },
    ],
  },
  {
    id: 'c3',
    name: 'Selam Bekele',
    since: '2026',
    phone: '+251 922 310 458',
    city: 'Bahir Dar',
    vehicle: 'Foton Tunland',
    source: 'APEX Connect',
    refCode: 'VC-5M9L2',
    status: 'Prospect',
    value: 'ETB 1.4M',
    lastTouch: '12 Nov 2026',
    timeline: [
      {
        id: 't6',
        date: '12 Nov',
        text: 'Brochure sent via WhatsApp',
        actor: 'Abel A.',
      },
    ],
  },
  {
    id: 'c4',
    name: 'Tewodros Girma',
    since: '2024',
    phone: '+251 911 806 219',
    city: 'Addis Ababa',
    vehicle: 'Foton FSR',
    source: 'Showroom',
    refCode: 'VC-3R7N8',
    status: 'Customer',
    value: 'ETB 4.5M',
    lastTouch: '11 Nov 2026',
    timeline: [
      {
        id: 't7',
        date: '11 Nov',
        text: 'Showroom inspection at Bole',
        actor: 'Yodit M.',
      },
    ],
  },
  {
    id: 'c5',
    name: 'Nardos PLC',
    since: '2022',
    phone: '+251 914 771 002',
    city: 'Hawassa',
    vehicle: 'Foton Truck',
    source: 'Cold call',
    refCode: 'VC-9Q1T4',
    status: 'Customer',
    value: 'ETB 8.8M',
    lastTouch: '08 Nov 2026',
    timeline: [
      {
        id: 't8',
        date: '08 Nov',
        text: '36-month financing sheet shared',
        actor: 'Hanna Lemma.',
      },
    ],
  },
  {
    id: 'c6',
    name: 'Abadihun Tesfaye',
    since: '2026',
    phone: '+251 918 205 663',
    city: 'Adama',
    vehicle: 'Foton FSR',
    source: 'APEX Connect',
    refCode: 'VC-6H2D5',
    status: 'Prospect',
    value: 'ETB 0.9M',
    lastTouch: '06 Nov 2026',
    timeline: [
      {
        id: 't9',
        date: '06 Nov',
        text: 'Lead captured from campaign',
        actor: 'Connect',
      },
    ],
  },
  {
    id: 'c7',
    name: 'Rift Valley Cement',
    since: '2021',
    phone: '+251 914 118 600',
    city: 'Addis Ababa',
    vehicle: 'Foton Truck',
    source: 'Referral',
    refCode: 'VC-1Z8X0',
    status: 'Customer',
    value: 'ETB 9.4M',
    lastTouch: '04 Nov 2026',
    timeline: [
      {
        id: 't10',
        date: '04 Nov',
        text: 'Quarterly fleet review call',
        actor: 'Abel A.',
      },
    ],
  },
];

const SOURCES = ['APEX Connect', 'Referral', 'Showroom', 'Cold call'];

export default function CrmView() {
  const [customers, setCustomers] = useState(INITIAL_CUSTOMERS);
  const [selectedId, setSelectedId] = useState('c1');
  const [query, setQuery] = useState('');
  const [sourceFilter, setSourceFilter] = useState('all');

  // Modals / inline drawers
  const [showAddLead, setShowAddLead] = useState(false);
  const [activeAction, setActiveAction] = useState(null); // 'call' | 'followup' | null
  const [noteText, setNoteText] = useState('');
  const [followUpDate, setFollowUpDate] = useState('2026-12-28');

  const [newLead, setNewLead] = useState({
    name: '',
    phone: '+251 ',
    city: 'Addis Ababa',
    vehicle: 'Foton Truck',
    source: 'APEX Connect',
    value: 'ETB 2.5M',
  });

  const filteredCustomers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return customers.filter((c) => {
      const matchesQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        c.vehicle.toLowerCase().includes(q);
      const matchesSource =
        sourceFilter === 'all' || c.source === sourceFilter;
      return matchesQuery && matchesSource;
    });
  }, [customers, query, sourceFilter]);

  const selectedCustomer =
    customers.find((c) => c.id === selectedId) || filteredCustomers[0] || customers[0];

  const handleCreateLead = async (e) => {
    e.preventDefault();
    if (!newLead.name.trim()) return;

    const created = {
      id: `c-${Date.now()}`,
      name: newLead.name.trim(),
      since: '2026',
      phone: newLead.phone.trim() || '+251 911 000 000',
      city: newLead.city.trim() || 'Addis Ababa',
      vehicle: newLead.vehicle,
      source: newLead.source,
      refCode: `VC-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
      status: 'Prospect',
      value: newLead.value || 'ETB 1.5M',
      lastTouch: '25 Dec 2026',
      timeline: [
        {
          id: `t-${Date.now()}`,
          date: '25 Dec',
          text: 'Lead added to CRM',
          actor: 'Abel A.',
        },
      ],
    };

    try {
      await api.post('/crm/customers', created);
    } catch {
      // Keep optimistic local state when offline or before endpoint wiring
    }

    setCustomers((prev) => [created, ...prev]);
    setSelectedId(created.id);
    setNewLead({
      name: '',
      phone: '+251 ',
      city: 'Addis Ababa',
      vehicle: 'Foton Truck',
      source: 'APEX Connect',
      value: 'ETB 2.5M',
    });
    setShowAddLead(false);
  };

  const handleSaveActivity = async (e) => {
    e.preventDefault();
    if (!selectedCustomer || !noteText.trim()) return;

    const entry = {
      id: `t-${Date.now()}`,
      date:
        activeAction === 'followup'
          ? new Date(`${followUpDate}T00:00:00`).toLocaleDateString('en-GB', {
              day: '2-digit',
              month: 'short',
            })
          : '25 Dec',
      text:
        activeAction === 'followup'
          ? `Follow-up · ${noteText.trim()}`
          : `Call · ${noteText.trim()}`,
      actor: 'Abel A.',
    };

    try {
      await api.post(`/crm/customers/${selectedCustomer.id}/timeline`, entry);
    } catch {
      // Keep optimistic local state
    }

    setCustomers((prev) =>
      prev.map((c) =>
        c.id === selectedCustomer.id
          ? {
              ...c,
              lastTouch: '25 Dec 2026',
              timeline: [entry, ...c.timeline],
            }
          : c
      )
    );

    setNoteText('');
    setActiveAction(null);
  };

  return (
    <div className="space-y-5">
      {/* Header row */}
      <div className="flex flex-wrap items-center gap-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0f172a]">CRM</h1>
          <p className="mt-0.5 text-xs text-slate-500">
            Customers, and the leads that came from Customer Connect.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setSourceFilter('all');
              setQuery('');
            }}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
          >
            <Database className="h-3.5 w-3.5 text-[#16a34a]" />
            Customer DB
          </button>

          <button
            type="button"
            onClick={() => setShowAddLead(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
          >
            <UserPlus className="h-3.5 w-3.5 text-slate-600" />
            Add lead &amp; follow-up
          </button>
        </div>
      </div>

      {/* Filter bar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative w-full max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search customers..."
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-800 placeholder-slate-400 focus:border-[#16d94b] focus:outline-none"
          />
        </div>

        <div className="relative">
          <select
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value)}
            className="appearance-none rounded-lg border border-slate-200 bg-white py-2 pl-3.5 pr-9 text-xs font-medium text-slate-700 focus:border-[#16d94b] focus:outline-none"
          >
            <option value="all">All sources</option>
            {SOURCES.map((src) => (
              <option key={src} value={src}>
                {src}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
        </div>

        <span className="text-xs text-slate-400">482 customers</span>
      </div>

      {/* Main grid: Customers table (8-9 cols) + Detail card (3-4 cols) */}
      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-12">
        {/* Table */}
        <section className="rounded-xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)] xl:col-span-9">
          <div className="border-b border-slate-100 px-6 py-4">
            <h2 className="text-sm font-semibold text-slate-900">Customers</h2>
            <p className="mt-0.5 text-[11px] text-slate-400">Page 1 of 61</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  <th className="px-6 py-3.5">Name</th>
                  <th className="px-3 py-3.5">Phone</th>
                  <th className="px-3 py-3.5">City</th>
                  <th className="px-3 py-3.5">Vehicle</th>
                  <th className="px-3 py-3.5">Source</th>
                  <th className="px-3 py-3.5">Status</th>
                  <th className="px-6 py-3.5 text-right">Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredCustomers.map((row) => {
                  const isSelected = selectedCustomer?.id === row.id;
                  return (
                    <tr
                      key={row.id}
                      onClick={() => {
                        setSelectedId(row.id);
                        setActiveAction(null);
                      }}
                      className={`cursor-pointer transition ${
                        isSelected ? 'bg-[#f4faf6]' : 'hover:bg-slate-50/70'
                      }`}
                    >
                      <td className="whitespace-nowrap px-6 py-3.5 font-semibold text-slate-900">
                        {row.name}
                      </td>
                      <td className="whitespace-nowrap px-3 py-3.5 text-slate-600">
                        {row.phone}
                      </td>
                      <td className="whitespace-nowrap px-3 py-3.5 text-slate-600">
                        {row.city}
                      </td>
                      <td className="whitespace-nowrap px-3 py-3.5 text-slate-600">
                        {row.vehicle}
                      </td>
                      <td className="whitespace-nowrap px-3 py-3.5 text-slate-600">
                        {row.source}
                      </td>
                      <td className="whitespace-nowrap px-3 py-3.5">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-medium ${
                            row.status === 'Customer'
                              ? 'bg-[#1e5f3e] text-white'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-6 py-3.5 text-right font-medium text-slate-700">
                        {row.value}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Detail card */}
        {selectedCustomer && (
          <aside className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] xl:col-span-3">
            <div className="border-b border-slate-100 pb-3.5">
              <h2 className="text-sm font-bold text-slate-900">
                {selectedCustomer.name}
              </h2>
              <p className="mt-0.5 text-[11px] text-slate-400">
                Customer since {selectedCustomer.since} ·{' '}
                {selectedCustomer.vehicle}
              </p>
            </div>

            <dl className="mt-4 space-y-2.5 border-b border-slate-100 pb-4 text-xs">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-slate-400">Phone</dt>
                <dd className="font-semibold text-slate-900">
                  {selectedCustomer.phone}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-slate-400">City</dt>
                <dd className="font-semibold text-slate-900">
                  {selectedCustomer.city}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-slate-400">Source</dt>
                <dd className="font-semibold text-slate-900">
                  {selectedCustomer.source} · {selectedCustomer.refCode}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-slate-400">Last touch</dt>
                <dd className="font-semibold text-slate-900">
                  {selectedCustomer.lastTouch}
                </dd>
              </div>
            </dl>

            {/* Timeline */}
            <div className="mt-4">
              <h3 className="text-xs font-semibold text-slate-900">Timeline</h3>
              <ul className="mt-3 space-y-3">
                {selectedCustomer.timeline.map((item) => (
                  <li key={item.id} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e8f8ed] text-[#16a34a]">
                      <Clock className="h-3 w-3" />
                    </span>
                    <div className="text-[11px] leading-snug">
                      <p className="text-slate-700">
                        <span className="font-semibold text-slate-900">
                          {item.date}
                        </span>{' '}
                        · {item.text}
                      </p>
                      <p className="text-[10px] text-slate-400">{item.actor}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Inline Log call / Add follow-up form */}
            {activeAction && (
              <form
                onSubmit={handleSaveActivity}
                className="mt-4 space-y-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-slate-800">
                    {activeAction === 'followup'
                      ? 'Schedule follow-up'
                      : 'Log phone call'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveAction(null)}
                    className="text-slate-400 hover:text-slate-600"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>

                {activeAction === 'followup' && (
                  <input
                    type="date"
                    value={followUpDate}
                    onChange={(e) => setFollowUpDate(e.target.value)}
                    className="w-full rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800"
                  />
                )}

                <input
                  type="text"
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  placeholder={
                    activeAction === 'followup'
                      ? 'e.g., Send financing schedule'
                      : 'e.g., Discussed 36-month fleet quote'
                  }
                  className="w-full rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800"
                />

                <button
                  type="submit"
                  className="w-full rounded-md bg-[#1e5f3e] py-1.5 text-xs font-semibold text-white hover:bg-[#174d32]"
                >
                  Save
                </button>
              </form>
            )}

            {/* Action buttons */}
            <div className="mt-5 flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setActiveAction('call');
                  setNoteText('');
                }}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
              >
                <PhoneCall className="h-3.5 w-3.5" />
                Log call
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveAction('followup');
                  setNoteText('');
                }}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#16d94b] px-3 py-2 text-xs font-semibold text-[#06210e] shadow-sm transition hover:bg-[#12c242]"
              >
                <CalendarPlus className="h-3.5 w-3.5" />
                Add follow-up
              </button>
            </div>
          </aside>
        )}
      </div>

      {/* Add lead & follow-up modal */}
      {showAddLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form
            onSubmit={handleCreateLead}
            className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-sm font-bold text-slate-900">
                Add lead &amp; follow-up
              </h2>
              <button
                type="button"
                onClick={() => setShowAddLead(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <div>
                <label className="mb-1 block font-semibold text-slate-700">
                  Name
                </label>
                <input
                  required
                  type="text"
                  value={newLead.name}
                  onChange={(e) =>
                    setNewLead((p) => ({ ...p, name: e.target.value }))
                  }
                  placeholder="e.g., Bereket Logistics"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">
                    Phone
                  </label>
                  <input
                    type="text"
                    value={newLead.phone}
                    onChange={(e) =>
                      setNewLead((p) => ({ ...p, phone: e.target.value }))
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">
                    City
                  </label>
                  <input
                    type="text"
                    value={newLead.city}
                    onChange={(e) =>
                      setNewLead((p) => ({ ...p, city: e.target.value }))
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">
                    Vehicle
                  </label>
                  <input
                    type="text"
                    value={newLead.vehicle}
                    onChange={(e) =>
                      setNewLead((p) => ({ ...p, vehicle: e.target.value }))
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">
                    Source
                  </label>
                  <select
                    value={newLead.source}
                    onChange={(e) =>
                      setNewLead((p) => ({ ...p, source: e.target.value }))
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2"
                  >
                    {SOURCES.map((src) => (
                      <option key={src} value={src}>
                        {src}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddLead(false)}
                className="rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#16d94b] px-4 py-2 text-xs font-semibold text-[#06210e] hover:bg-[#12c242]"
              >
                Save lead
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
