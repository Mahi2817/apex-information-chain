import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ApexAIWidget from './components/ApexAIWidget';
import LoginPage from './components/LoginPage';
import Plan from './components/Plan';
import CreateView from './components/CreateView';
import TrackView from './components/TrackView';
import DocumentView from './components/DocumentView';
import AnalyticsView from './components/AnalyticsView';
import PerformanceView from './components/PerformanceView';
import CrmView from './components/CrmView';
import OperationsView from './components/OperationsView';
import TopBar from './components/TopBar';
import SettingsView from './components/SettingsView';
import OperationDashboard from './components/OperationDashboard';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('apex_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const handleLogout = () => {
    localStorage.removeItem('apex_token');
    localStorage.removeItem('apex_user');
    sessionStorage.removeItem('apex_token');
    sessionStorage.removeItem('apex_user');
    setUser(null);
  };

  if (!user) {
    return <LoginPage
  onLoginSuccess={(loggedInUser) => {
    setUser(loggedInUser);
    if (loggedInUser?.defaultTab) {
      setActiveTab(loggedInUser.defaultTab);
    }
  }}
/>
  }

  return (
    <div className="flex min-h-screen bg-[#f4f7f5]">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={user}
        onLogout={handleLogout}
      />

      {/* Right column: TopBar stacked on top of Main */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <TopBar
          activeTab={activeTab}
          user={user}
          onNavigateTab={(tab) => setActiveTab(tab)}
          onLogout={handleLogout}
        />

        <main className="flex-1 overflow-y-auto p-8">

         {activeTab === 'dashboard' &&
         (user?.role === 'OPERATION' ? (
            <OperationDashboard
              user={user}
            onNavigateTab={(tab) => setActiveTab(tab)}
           />
         ) : (
      <Dashboard onNewActivity={() => setActiveTab('create')} />
        ))}

          {activeTab === 'plan' && (
            <Plan
              onNewActivity={() => setActiveTab('create')}
              onOpenActivity={() => setActiveTab('track')}
            />
          )}

          {activeTab === 'create' && (
            <CreateView
              onCancel={() => setActiveTab('dashboard')}
              onSaved={() => setActiveTab('plan')}
            />
          )}

          {activeTab === 'track' && (
            <TrackView onOpenTaskMatrix={() => setActiveTab('plan')} />
          )}

          {activeTab === 'document' && (
            <DocumentView onOpenTaskMatrix={() => setActiveTab('plan')} />
          )}

          {activeTab === 'analytics' && (
            <AnalyticsView onNavigateTab={(tab) => setActiveTab(tab)} />
          )}

          {activeTab === 'performance' && (
            <PerformanceView onNavigateTab={(tab) => setActiveTab(tab)} />
          )}

          {activeTab === 'crm' && <CrmView />}

          {activeTab === 'operations' && <OperationsView />}

          {activeTab === 'settings' && (
  <SettingsView
    user={user}
    onUpdateUser={(updatedUser) => setUser(updatedUser)}
  />
)}

          {![
            'dashboard',
            'plan',
            'create',
            'track',
            'document',
            'analytics',
            'performance',
            'crm',
            'operations',
            'settings',
          ].includes(activeTab) && (
            <div className="rounded-xl border border-gray-100 bg-white p-8 shadow-sm">
              <h2 className="text-xl font-bold capitalize">{activeTab} Workspace</h2>
              <p className="mt-1 text-sm text-gray-500">
                Connected to backend API endpoint <code>/api/{activeTab}</code>.
              </p>
            </div>
          )}
        </main>
      </div>

      <ApexAIWidget />
    </div>
  );
}

