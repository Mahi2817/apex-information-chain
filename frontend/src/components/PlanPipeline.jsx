import React, { useEffect, useState } from 'react';
import api from '../services/api';

const STAGES = ['BRIEF', 'APPROVED', 'SCHEDULED', 'RUNNING', 'REVIEW', 'DELAYED', 'DONE'];

export default function PlanPipeline() {
  const [activities, setActivities] = useState([]);
  const [search, setSearch] = useState('');
  const [stageFilter, setStageFilter] = useState('');

  const loadActivities = async () => {
    try {
      const { data } = await api.get('/activities', {
        params: { search: search || undefined, stage: stageFilter || undefined },
      });
      setActivities(data);
    } catch {
      setActivities([]);
    }
  };

  useEffect(() => {
    loadActivities();
  }, [stageFilter]);

  const approveActivity = async (id) => {
    await api.patch(`/activities/${id}/approve`);
    loadActivities();
  };

  const grouped = STAGES.reduce((acc, stage) => {
    acc[stage] = activities.filter((a) => a.stage === stage);
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Marketing Pipeline</h2>
          <p className="text-sm text-gray-500">Briefs, approvals, and scheduled campaigns</p>
        </div>
        <div className="flex gap-2">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && loadActivities()}
            placeholder="Search pipeline..."
            className="border rounded-lg px-3 py-2 text-sm bg-white outline-none"
          />
          <select
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value)}
            className="border rounded-lg px-3 py-2 text-sm bg-white outline-none"
          >
            <option value="">All stages</option>
            {STAGES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-4">
        {STAGES.map((stage) => (
          <div key={stage} className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold tracking-wider text-gray-600">{stage}</h3>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-gray-100 text-gray-700">
                {grouped[stage]?.length || 0}
              </span>
            </div>

            <div className="space-y-2.5">
              {(grouped[stage] || []).map((item) => (
                <div key={item.id} className="border border-gray-100 rounded-lg p-3 space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-gray-400">
                    <span>{item.reference}</span>
                    <span>{item.type}</span>
                  </div>
                  <p className="text-sm font-semibold text-gray-900">{item.title}</p>
                  <p className="text-xs text-gray-500">
                    {item.ownerName} • ETB {Number(item.budget || 0).toLocaleString()}
                  </p>
                  {stage === 'BRIEF' && (
                    <button
                      onClick={() => approveActivity(item.id)}
                      className="w-full mt-1 bg-[#16db2d] hover:bg-[#12c026] text-[#07260d] text-xs font-semibold py-1.5 rounded-md"
                    >
                      Approve brief
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}