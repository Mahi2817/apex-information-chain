import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function CRM() {
  const [customers, setCustomers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');
  const [callForm, setCallForm] = useState({ duration: '7 min', outcome: '' });
  const [followUpForm, setFollowUpForm] = useState({
    type: 'Call',
    task: '',
    dueDate: '2026-12-23',
    ownerName: 'Abel A.',
  });

  const loadCustomers = async () => {
    try {
      const { data } = await api.get('/customers', {
        params: { search: search || undefined },
      });
      setCustomers(data);
      if (data.length && !selected) setSelected(data[0]);
    } catch {
      setCustomers([]);
    }
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  const logCall = async (e) => {
    e.preventDefault();
    if (!selected || !callForm.outcome.trim()) return;
    await api.post(`/customers/${selected.id}/calls`, callForm);
    setCallForm({ duration: '7 min', outcome: '' });
    loadCustomers();
  };

  const addFollowUp = async (e) => {
    e.preventDefault();
    if (!selected || !followUpForm.task.trim()) return;
    await api.post('/followups', { ...followUpForm, customerId: selected.id });
    setFollowUpForm({ ...followUpForm, task: '' });
    loadCustomers();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-5 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Customer DB</h2>
            <p className="text-xs text-gray-500">Leads and inquiries from Customer Connect</p>
          </div>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && loadCustomers()}
            placeholder="Search customers..."
            className="border rounded-lg px-3 py-2 text-sm outline-none"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-3 py-2">Name</th>
                <th className="px-3 py-2">Phone</th>
                <th className="px-3 py-2">City</th>
                <th className="px-3 py-2">Vehicle</th>
                <th className="px-3 py-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {customers.map((c) => (
                <tr
                  key={c.id}
                  onClick={() => setSelected(c)}
                  className={`cursor-pointer ${selected?.id === c.id ? 'bg-emerald-50/70' : 'hover:bg-gray-50'}`}
                >
                  <td className="px-3 py-2.5 font-medium">{c.name}</td>
                  <td className="px-3 py-2.5 text-gray-600">{c.phone}</td>
                  <td className="px-3 py-2.5 text-gray-600">{c.city}</td>
                  <td className="px-3 py-2.5 text-gray-600">{c.vehicleInterest}</td>
                  <td className="px-3 py-2.5 text-xs font-semibold text-emerald-700">{c.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 space-y-5">
        {selected ? (
          <>
            <div>
              <h3 className="text-lg font-bold text-gray-900">{selected.name}</h3>
              <p className="text-xs text-gray-500">
                {selected.phone} • {selected.city} • {selected.source}
              </p>
            </div>

            <form onSubmit={logCall} className="space-y-2 border-t pt-4">
              <p className="text-xs font-bold text-gray-700">Log call</p>
              <input
                value={callForm.duration}
                onChange={(e) => setCallForm({ ...callForm, duration: e.target.value })}
                placeholder="Duration (e.g. 7 min)"
                className="w-full border rounded-lg px-3 py-1.5 text-sm"
              />
              <input
                value={callForm.outcome}
                onChange={(e) => setCallForm({ ...callForm, outcome: e.target.value })}
                placeholder="Call outcome"
                className="w-full border rounded-lg px-3 py-1.5 text-sm"
              />
              <button className="w-full bg-[#0f291e] text-white text-xs font-semibold py-2 rounded-lg">
                Save call log
              </button>
            </form>

            <form onSubmit={addFollowUp} className="space-y-2 border-t pt-4">
              <p className="text-xs font-bold text-gray-700">Schedule follow-up</p>
              <input
                value={followUpForm.task}
                onChange={(e) => setFollowUpForm({ ...followUpForm, task: e.target.value })}
                placeholder="Task (e.g. Send finance quote)"
                className="w-full border rounded-lg px-3 py-1.5 text-sm"
              />
              <input
                type="date"
                value={followUpForm.dueDate}
                onChange={(e) => setFollowUpForm({ ...followUpForm, dueDate: e.target.value })}
                className="w-full border rounded-lg px-3 py-1.5 text-sm"
              />
              <button className="w-full bg-[#16db2d] text-[#07260d] text-xs font-semibold py-2 rounded-lg">
                Add follow-up
              </button>
            </form>
          </>
        ) : (
          <p className="text-sm text-gray-400">Select a customer to view logs and follow-ups.</p>
        )}
      </div>
    </div>
  );
}