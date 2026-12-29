import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Headphones,
  Users,
  Bell,
  Settings,
  ChevronDown,
  Check,
  LogOut,
  MessageSquare,
  Calendar,
  AlertTriangle,
  Truck,
  BookOpen,
  User,
  Plus,
} from 'lucide-react';
import api from '../api';

const INITIAL_NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'FSR launch brief awaiting approval',
    meta: 'Abel A. · 12 min ago',
    unread: true,
    icon: AlertTriangle,
    tab: 'plan',
  },
  {
    id: 'n2',
    title: 'New inquiry from Kebede Worku',
    meta: 'APEX Connect · 45 min ago',
    unread: true,
    icon: MessageSquare,
    tab: 'crm',
  },
  {
    id: 'n3',
    title: 'Tipper fleet day starts in 2 days',
    meta: 'Adama showroom · 2 hrs ago',
    unread: true,
    icon: Calendar,
    tab: 'plan',
  },
  {
    id: 'n4',
    title: 'Stock batch EVR-0024 delayed',
    meta: 'Bole yard · Yesterday',
    unread: false,
    icon: Truck,
    tab: 'operations',
  },
];

const INITIAL_TEAM_MEMBERS = [
  {
    id: 'tm-1',
    initials: 'YM',
    name: 'Yodit M.',
    role: 'Marketing lead',
    status: 'Online',
    dotColor: 'bg-[#16a34a]',
    isYou: false,
  },
  {
    id: 'tm-2',
    initials: 'HL',
    name: 'Hanna Lemma',
    role: 'Content',
    status: 'In a call',
    dotColor: 'bg-[#4ade80]',
    isYou: false,
  },
  {
    id: 'tm-3',
    initials: 'MD',
    name: 'Mulugeta D.',
    role: 'Operations',
    status: 'Online',
    dotColor: 'bg-[#16a34a]',
    isYou: false,
  },
  {
    id: 'tm-4',
    initials: 'AA',
    name: 'Abel A.',
    role: 'Marketer',
    status: 'Online',
    dotColor: 'bg-[#16a34a]',
    isYou: true,
  },
  {
    id: 'tm-5',
    initials: 'BT',
    name: 'Bethel T.',
    role: 'Administrator',
    status: 'Away',
    dotColor: 'bg-amber-400',
    isYou: false,
  },
];

const INITIAL_SHARED_ITEMS = [
  {
    id: 'sh-1',
    title: 'Tipper fleet day run-sheet',
    owner: 'Hanna Lemma',
  },
  {
    id: 'sh-2',
    title: 'Foton Tunland print ads',
    owner: 'Yodit M.',
  },
];

const TAB_TITLES = {
  dashboard: { title: 'Dashboard', breadcrumb: 'Overview' },
  plan: { title: 'Plan', breadcrumb: 'Marketing . Plan' },
  create: { title: 'Create', breadcrumb: 'Marketing . Create' },
  track: { title: 'Track', breadcrumb: 'Marketing . Track' },
  document: { title: 'Document', breadcrumb: 'Marketing . Document' },
  analytics: { title: 'Analytics', breadcrumb: 'Marketing . Analytics' },
  performance: { title: 'Performance', breadcrumb: 'Marketing . Performance' },
  crm: { title: 'CRM', breadcrumb: 'Relationship . CRM' },
  operations: { title: 'Operations', breadcrumb: 'Operations . Vehicles & Stock' },
  settings: { title: 'Settings', breadcrumb: 'Marketing . Settings' },
};

function getInitials(name) {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] || ''}${parts[parts.length - 1][0] || ''}`.toUpperCase();
}

export default function TopBar({
  activeTab = 'dashboard',
  user,
  onNavigateTab,
  onLogout,
}) {
  const safeUser = {
    name: user?.name || 'Abel A.',
    role: user?.role || 'Marketer',
    email: user?.email || 'manager@foton-apex.local',
    avatarUrl: user?.avatarUrl || '',
  };

  const [openMenu, setOpenMenu] = useState(null);
  const [language, setLanguage] = useState('EN');
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [autoAssignLeads, setAutoAssignLeads] = useState(true);

  // Team popover state
  const [teamMembers, setTeamMembers] = useState(INITIAL_TEAM_MEMBERS);
  const [sharedItems, setSharedItems] = useState(INITIAL_SHARED_ITEMS);
  const [showInviteForm, setShowInviteForm] = useState(false);
  const [showShareForm, setShowShareForm] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('Marketer');
  const [shareTitle, setShareTitle] = useState('');

  const containerRef = useRef(null);

  const unreadCount = useMemo(
    () => notifications.filter((n) => n.unread).length,
    [notifications]
  );

  const headerMeta = TAB_TITLES[activeTab] || {
    title: activeTab.charAt(0).toUpperCase() + activeTab.slice(1),
    breadcrumb: 'Workspace',
  };

  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpenMenu(null);
        setShowInviteForm(false);
        setShowShareForm(false);
      }
    }
    function handleEscape(e) {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setShowInviteForm(false);
        setShowShareForm(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const toggleMenu = (name) => {
    setOpenMenu((prev) => (prev === name ? null : name));
    if (name !== 'team') {
      setShowInviteForm(false);
      setShowShareForm(false);
    }
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const handleNotificationClick = (item) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === item.id ? { ...n, unread: false } : n))
    );
    setOpenMenu(null);
    if (item.tab) onNavigateTab?.(item.tab);
  };

  const handleInviteSubmit = async (e) => {
    e.preventDefault();
    const trimmed = inviteEmail.trim();
    if (!trimmed) return;

    const handleName = trimmed.split('@')[0] || 'Member';
    const displayName =
      handleName.charAt(0).toUpperCase() + handleName.slice(1);

    const newMember = {
      id: `tm-${Date.now()}`,
      initials: getInitials(displayName),
      name: displayName,
      role: inviteRole,
      status: 'Online',
      dotColor: 'bg-[#16a34a]',
      isYou: false,
    };

    try {
      await api.post('/team/invite', { email: trimmed, role: inviteRole });
    } catch {
      // Optimistic local update if backend invite route isn't wired yet
    }

    setTeamMembers((prev) => [...prev, newMember]);
    setInviteEmail('');
    setShowInviteForm(false);
  };

  const handleShareSubmit = (e) => {
    e.preventDefault();
    const trimmed = shareTitle.trim();
    if (!trimmed) return;

    setSharedItems((prev) => [
      { id: `sh-${Date.now()}`, title: trimmed, owner: safeUser.name },
      ...prev,
    ]);
    setShareTitle('');
    setShowShareForm(false);
  };

  return (
    <header
      ref={containerRef}
      className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200/80 bg-white px-6"
    >
      {/* Left: Page title & breadcrumb */}
      <div>
        <h2 className="text-sm font-bold leading-tight text-[#0f172a]">
          {headerMeta.title}
        </h2>
        <p className="text-[11px] text-slate-400">{headerMeta.breadcrumb}</p>
      </div>

      {/* Right: Action icons */}
      <div className="relative flex items-center gap-2">
        {/* Support / Help */}
        <div className="relative">
          <button
            type="button"
            onClick={() => toggleMenu('support')}
            aria-label="Support"
            aria-expanded={openMenu === 'support'}
            className={`flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 ${
              openMenu === 'support' ? 'bg-slate-100 text-slate-900' : ''
            }`}
          >
            <Headphones className="h-4 w-4" />
          </button>

          {openMenu === 'support' && (
            <div className="absolute right-0 mt-2 w-64 rounded-xl border border-slate-200 bg-white p-3 shadow-lg">
              <p className="text-xs font-bold text-slate-900">APEX Support</p>
              <p className="mt-0.5 text-[11px] text-slate-400">
                Get help with campaigns, CRM, or stock.
              </p>
              <div className="mt-3 space-y-1">
                <button
                  type="button"
                  onClick={() => setOpenMenu(null)}
                  className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs text-slate-700 hover:bg-slate-50"
                >
                  <BookOpen className="h-3.5 w-3.5 text-[#16a34a]" />
                  User guide (EN / AM)
                </button>
                <button
                  type="button"
                  onClick={() => setOpenMenu(null)}
                  className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs text-slate-700 hover:bg-slate-50"
                >
                  <Headphones className="h-3.5 w-3.5 text-[#16a34a]" />
                  Contact IT desk
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Team (small dropdown popover) */}
        <div className="relative">
          <button
            type="button"
            onClick={() => toggleMenu('team')}
            aria-label="Team"
            aria-expanded={openMenu === 'team'}
            className={`flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 ${
              openMenu === 'team' ? 'bg-slate-100 text-slate-900' : ''
            }`}
          >
            <Users className="h-4 w-4" />
          </button>

          {openMenu === 'team' && (
            <div className="absolute right-0 mt-2 w-[320px] rounded-xl border border-slate-200 bg-white p-4 shadow-xl">
              {/* Header */}
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-[#0f172a]">Team</h3>
                <button
                  type="button"
                  onClick={() => {
                    setShowInviteForm((prev) => !prev);
                    setShowShareForm(false);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#1e5f3e]/35 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1e5f3e] transition hover:bg-[#f4faf6]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Invite
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowShareForm((prev) => !prev);
                    setShowInviteForm(false);
                  }}
                  aria-label="Share with APEX today"
                  className="flex h-6 w-6 items-center justify-center rounded-md text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Optional inline Invite form */}
              {showInviteForm && (
                <form
                  onSubmit={handleInviteSubmit}
                  className="mt-3 space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-2.5"
                >
                  <input
                    type="email"
                    required
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    placeholder="colleague@foton-apex.local"
                    className="w-full rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800 focus:border-[#16d94b] focus:outline-none"
                  />
                  <div className="flex items-center gap-2">
                    <select
                      value={inviteRole}
                      onChange={(e) => setInviteRole(e.target.value)}
                      className="flex-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] text-slate-700"
                    >
                      <option value="Marketer">Marketer</option>
                      <option value="Marketing lead">Marketing lead</option>
                      <option value="Content">Content</option>
                      <option value="Operations">Operations</option>
                      <option value="Administrator">Administrator</option>
                    </select>
                    <button
                      type="submit"
                      className="rounded-md bg-[#16d94b] px-2.5 py-1 text-[11px] font-semibold text-[#06210e] hover:bg-[#12c242]"
                    >
                      Send
                    </button>
                  </div>
                </form>
              )}

              {/* Members list */}
              <ul className="mt-4 space-y-3">
                {teamMembers.map((member) => (
                  <li
                    key={member.id}
                    className="flex items-center justify-between gap-2.5"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e3efe8] text-[10px] font-semibold text-[#1e5f3e]">
                        {member.initials}
                      </span>
                      <div className="leading-tight">
                        <p className="text-xs font-semibold text-[#0f172a]">
                          {member.name}
                        </p>
                        <p className="text-[10px] text-slate-400">
                          {member.role}
                          {member.isYou ? ' · you' : ''}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${member.dotColor}`}
                      />
                      <span>{member.status}</span>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Shared with APEX today */}
              <div className="mt-4 border-t border-slate-100 pt-3">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Shared with APEX today
                </p>

                {showShareForm && (
                  <form
                    onSubmit={handleShareSubmit}
                    className="mt-2 flex items-center gap-1.5"
                  >
                    <input
                      type="text"
                      value={shareTitle}
                      onChange={(e) => setShareTitle(e.target.value)}
                      placeholder="Brief or document title..."
                      className="flex-1 rounded-md border border-slate-200 px-2.5 py-1 text-[11px] text-slate-800 focus:border-[#16d94b] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded-md bg-[#1e5f3e] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#174d32]"
                    >
                      Add
                    </button>
                  </form>
                )}

                <ul className="mt-2 space-y-1.5">
                  {sharedItems.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-baseline gap-2 text-[11px]"
                    >
                      <span className="font-semibold text-[#0f172a]">
                        {item.title}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {item.owner}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            type="button"
            onClick={() => toggleMenu('notifications')}
            aria-label="Notifications"
            aria-expanded={openMenu === 'notifications'}
            className={`relative flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 ${
              openMenu === 'notifications' ? 'bg-slate-100 text-slate-900' : ''
            }`}
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
            )}
          </button>

          {openMenu === 'notifications' && (
            <div className="absolute right-0 mt-2 w-80 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
              <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                <p className="text-xs font-bold text-slate-900">
                  Notifications{' '}
                  {unreadCount > 0 && (
                    <span className="ml-1 rounded-full bg-red-50 px-1.5 py-0.5 text-[10px] font-semibold text-red-600">
                      {unreadCount}
                    </span>
                  )}
                </p>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllRead}
                    className="text-[11px] font-semibold text-[#1e5f3e] hover:underline"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <ul className="max-h-72 divide-y divide-slate-100 overflow-y-auto">
                {notifications.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleNotificationClick(item)}
                        className={`flex w-full items-start gap-3 px-4 py-3 text-left transition hover:bg-slate-50 ${
                          item.unread ? 'bg-[#f4faf6]' : ''
                        }`}
                      >
                        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#e8f8ed] text-[#16a34a]">
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <div className="flex-1">
                          <p className="text-xs font-semibold text-slate-800">
                            {item.title}
                          </p>
                          <p className="mt-0.5 text-[10px] text-slate-400">
                            {item.meta}
                          </p>
                        </div>
                        {item.unread && (
                          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#16d94b]" />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>

        {/* Settings */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
    setOpenMenu(null);
    onNavigateTab?.('settings');
  }}
            aria-label="Settings"
            className={`flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 ${
              openMenu === 'settings' ? 'bg-slate-100 text-slate-900' : ''
            }`}
          >
            <Settings className="h-4 w-4" />
          </button>

          {openMenu === 'settings' && (
            <div className="absolute right-0 mt-2 w-72 rounded-xl border border-slate-200 bg-white p-4 shadow-lg">
              <p className="text-xs font-bold text-slate-900">Quick settings</p>
              <p className="mt-0.5 text-[11px] text-slate-400">
                Workspace preferences for {safeUser.name}
              </p>

              <div className="mt-3 space-y-3 border-t border-slate-100 pt-3">
                <label className="flex cursor-pointer items-center justify-between text-xs">
                  <span className="text-slate-700">Email alerts</span>
                  <input
                    type="checkbox"
                    checked={emailAlerts}
                    onChange={(e) => setEmailAlerts(e.target.checked)}
                    className="h-4 w-4 accent-[#1e5f3e]"
                  />
                </label>

                <label className="flex cursor-pointer items-center justify-between text-xs">
                  <span className="text-slate-700">Auto-assign new leads</span>
                  <input
                    type="checkbox"
                    checked={autoAssignLeads}
                    onChange={(e) => setAutoAssignLeads(e.target.checked)}
                    className="h-4 w-4 accent-[#1e5f3e]"
                  />
                </label>
              </div>

              <button
                type="button"
                onClick={() => {
                  setOpenMenu(null);
                  onNavigateTab?.('settings');
                }}
                className="mt-3 w-full rounded-lg border border-slate-200 py-1.5 text-center text-xs font-semibold text-[#1e5f3e] hover:bg-slate-50"
              >
                Open full settings
              </button>
            </div>
          )}
        </div>

        {/* Language switcher */}
        <div className="relative ml-1">
          <button
            type="button"
            onClick={() => toggleMenu('lang')}
            aria-expanded={openMenu === 'lang'}
            className="flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            {language}
            <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
          </button>

          {openMenu === 'lang' && (
            <div className="absolute right-0 mt-2 w-36 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg">
              {[
                { code: 'EN', label: 'English' },
                { code: 'AM', label: 'አማርኛ' },
              ].map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => {
                    setLanguage(lang.code);
                    setOpenMenu(null);
                  }}
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-xs text-slate-700 hover:bg-slate-50"
                >
                  <span>{lang.label}</span>
                  {language === lang.code && (
                    <Check className="h-3.5 w-3.5 text-[#16a34a]" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="relative ml-1">
          <button
            type="button"
            onClick={() => toggleMenu('profile')}
            aria-label="User profile"
            aria-expanded={openMenu === 'profile'}
            className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-[#1e5f3e] text-xs font-bold text-white transition hover:ring-2 hover:ring-[#16d94b]/40"
          >
            {safeUser.avatarUrl ? (
              <img
                src={safeUser.avatarUrl}
                alt={safeUser.name}
                className="h-full w-full object-cover"
              />
            ) : (
              safeUser.name.charAt(0).toUpperCase()
            )}
          </button>

          {openMenu === 'profile' && (
            <div className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
              <div className="border-b border-slate-100 px-2.5 py-2">
                <p className="text-xs font-bold text-slate-900">
                  {safeUser.name}
                </p>
                <p className="truncate text-[10px] text-slate-400">
                  {safeUser.email || safeUser.role}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setOpenMenu(null);
                  onNavigateTab?.('performance');
                }}
                className="mt-1 flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs text-slate-700 hover:bg-slate-50"
              >
                <User className="h-3.5 w-3.5 text-slate-400" />
                My performance
              </button>
              <button
                type="button"
                onClick={() => {
                  setOpenMenu(null);
                  onLogout?.();
                }}
                className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-red-600 hover:bg-red-50"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}


