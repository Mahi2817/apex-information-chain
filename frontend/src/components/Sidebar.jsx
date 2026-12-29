import React from 'react';
import {
  LayoutDashboard,
  Calendar,
  PenTool,
  TrendingUp,
  Folder,
  BarChart3,
  Award,
  Users,
  Truck,
  Wrench,
  Building2,
  ArrowLeftRight,
  ShoppingCart,
  Package,
  ClipboardList,
  Settings,
  LogOut,
} from 'lucide-react';

const MARKETING_NAV = [
  {
    label: 'OVERVIEW',
    items: [{ id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard }],
  },
  {
    label: 'MARKETING',
    items: [
      { id: 'plan', name: 'Plan', icon: Calendar },
      { id: 'create', name: 'Create', icon: PenTool },
      { id: 'track', name: 'Track', icon: TrendingUp },
      { id: 'document', name: 'Document', icon: Folder },
      { id: 'analytics', name: 'Analytics', icon: BarChart3 },
      { id: 'performance', name: 'Performance', icon: Award },
    ],
  },
  {
    label: 'RELATIONSHIP',
    items: [{ id: 'crm', name: 'CRM', icon: Users }],
  },
  {
    label: 'OPERATIONS',
    items: [{ id: 'operations', name: 'Operations', icon: Truck }],
  },
];

const OPERATION_NAV = [
  {
    label: 'OVERVIEW',
    items: [{ id: 'op-dashboard', name: 'Dashboard', icon: LayoutDashboard }],
  },
  {
    label: 'INVENTORY & FLEET',
    items: [
      { id: 'op-stock', name: 'Vehicles & Stock', icon: Truck },
      { id: 'op-assembly', name: 'Assembly', icon: Wrench },
      { id: 'op-showrooms', name: 'Showrooms', icon: Building2 },
      { id: 'op-movement', name: 'Movement', icon: ArrowLeftRight },
    ],
  },
  {
    label: 'PROCUREMENT',
    items: [
      { id: 'op-requests', name: 'Purchase Requests', icon: ShoppingCart },
      { id: 'op-parts', name: 'Parts & Inventory', icon: Package },
      { id: 'op-workorders', name: 'Work Orders', icon: ClipboardList },
    ],
  },
  {
    label: 'SYSTEM',
    items: [{ id: 'settings', name: 'Settings', icon: Settings }],
  },
];

export default function Sidebar({ activeTab, setActiveTab, user, onLogout }) {
  const navGroups =
    user?.role === 'OPERATION' ? OPERATION_NAV : MARKETING_NAV;

  return (
    <aside className="w-64 min-h-screen bg-[#0f1a15] text-gray-300 flex flex-col justify-between p-4">
      <div>
        {/* Brand */}
        <div className="flex items-center gap-3 px-2 mb-8">
          <div className="w-9 h-9 rounded-lg bg-[#16db2d] flex items-center justify-center font-bold text-[#0f1a15]">
            AX
          </div>
          <div>
            <h1 className="text-white font-bold tracking-wide text-sm">APEX</h1>
            <p className="text-[11px] text-emerald-400">Information chain</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-6">
          {navGroups.map((group) => (
            <div key={group.label}>
              <p className="px-3 text-[10px] font-semibold tracking-wider text-gray-500 mb-2">
                {group.label}
              </p>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                        active
                          ? 'bg-[#16db2d] text-[#07260d]'
                          : 'hover:bg-[#1a2e25] text-gray-300'
                      }`}
                    >
                      <Icon size={18} />
                      {item.name}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      {/* User Footer */}
      <div className="pt-4 border-t border-[#1d3228] flex items-center justify-between px-2">
        <div>
          <p className="text-sm font-semibold text-white">
            {user?.fullName || 'Abel A.'}
          </p>
          <p className="text-xs text-gray-400 capitalize">
            {user?.role?.toLowerCase() || 'Marketer'}
          </p>
        </div>
        <button onClick={onLogout} className="text-red-400 hover:text-red-300">
          <LogOut size={18} />
        </button>
      </div>
    </aside>
  );
}
