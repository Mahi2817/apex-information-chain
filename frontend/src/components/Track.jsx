import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function Track() {
  const [activities, setActivities] = useState([]);
  const [search, setSearch] = useState('');

  const fetchActivities = async () => {
    try {
      const { data } = await api.get('/activities', {
        params: { search: search || undefined },
      });
      setActivities(data);
    } catch {
      setActivities([]);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  const exportCsv = () => {
    const headers = ['Reference', 'Title', 'Type', 'Owner', 'Stage', 'Leads', 'Budget'];
    const rows = activities.map((a) => [
      a.reference,
      `"${(a.title || '').replace(/"/g, '""')}"`,
      a.type,
      a.ownerName,
      a.stage,
      a.leadsCount ?? 0,
      a.budget ?? 0,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'apex-activities.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const totalLeads = activities.reduce((sum, a) => sum + (a.leadsCount || 0), 0);
  const totalBudget = activities.reduce((sum, a) => sum + (a.budget || 0), 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Track Activities</h2>
          <p className="text-sm text-gray-500">Live status, leads produced, and spend to date</p>
        </div>
        <div className="flex gap-2">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && fetchActivities()}
            placeholder="Search activities..."
            className="border rounded-lg px-3 py-2 text-sm bg-white outline-none"
          />
          <button
            onClick={exportCsv}
            className="bg-[#0f291e] text-white text-sm font-semibold px-4 py-2 rounded-lg"
          >
            Export CSV
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
          <p className="text-xs font-semibold text-gray-500">ACTIVITIES</p>
          <p className="text-2xl font-bold mt-1">{activities.length}</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
          <p className="text-xs font-semibold text-gray-500">LEADS PRODUCED</p>
          <p className="text-2xl font-bold mt-1">{totalLeads}</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
          <p className="text-xs font-semibold text-gray-500">BUDGET / SPEND</p>
          <p className="text-2xl font-bold mt-1">ETB {totalBudget.toLocaleString()}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-xs uppercase text-gray-500">
            <tr>
              <th className="px-4 py-3">Activity</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Owner</th>
              <th className="px-4 py-3">Stage</th>
              <th className="px-4 py-3">Leads</th>
              <th className="px-4 py-3">Budget</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {activities.map((a) => (
              <tr key={a.id}>
                <td className="px-4 py-3 font-medium text-gray-900">{a.title}</td>
                <td className="px-4 py-3 text-gray-600">{a.type}</td>
                <td className="px-4 py-3 text-gray-600">{a.ownerName}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">
                    {a.stage}
                  </span>
                </td>
                <td className="px-4 py-3">{a.leadsCount ?? 0}</td>
                <td className="px-4 py-3">ETB {Number(a.budget || 0).toLocaleString()}</td>
              </tr>
            ))}
            {activities.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-gray-400">
                  No activities returned from /api/activities.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}