import { useState, useCallback } from 'react';
import { LayoutDashboard, Sparkles, BarChart3, Hash, Clock, Download, Info, Menu, X, ChevronRight } from 'lucide-react';
import Dashboard from './components/Dashboard';
import Summarizer from './components/Summarizer';
import Insights from './components/Insights';
import Keywords from './components/Keywords';
import History from './components/History';
import ExportCenter from './components/ExportCenter';
import AboutProject from './components/AboutProject';
import { type SummarizeResult } from './lib/summarizer';

type Tab = 'dashboard' | 'summarizer' | 'insights' | 'keywords' | 'history' | 'export' | 'about';

const tabs: { key: Tab; label: string; icon: typeof LayoutDashboard }[] = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'summarizer', label: 'AI Summarizer', icon: Sparkles },
  { key: 'insights', label: 'Insights', icon: BarChart3 },
  { key: 'keywords', label: 'Keywords', icon: Hash },
  { key: 'history', label: 'History', icon: Clock },
  { key: 'export', label: 'Export Center', icon: Download },
  { key: 'about', label: 'About Project', icon: Info },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [lastResult, setLastResult] = useState<SummarizeResult | null>(null);
  const [lastOriginal, setLastOriginal] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  }, []);

  const handleTabChange = useCallback((tab: Tab) => {
    setActiveTab(tab);
    if (window.innerWidth < 1024) setSidebarOpen(false);
  }, []);

  const renderTab = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'summarizer': return <Summarizer onResult={setLastResult} onOriginal={setLastOriginal} showToast={showToast} />;
      case 'insights': return <Insights result={lastResult} />;
      case 'keywords': return <Keywords result={lastResult} />;
      case 'history': return <History />;
      case 'export': return <ExportCenter result={lastResult} lastOriginal={lastOriginal} />;
      case 'about': return <AboutProject />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/80 flex">
      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-40 flex flex-col bg-white border-r border-gray-100 shadow-sm transition-all duration-300 ${sidebarOpen ? 'w-64 translate-x-0' : 'w-0 -translate-x-full lg:w-20 lg:translate-x-0'}`}>
        <div className={`flex items-center gap-3 p-5 border-b border-gray-100 ${!sidebarOpen && 'lg:justify-center lg:px-3'}`}>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center shadow-md shadow-sky-200 shrink-0">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          {sidebarOpen && (
            <div className="overflow-hidden">
              <h1 className="text-lg font-bold text-gray-800 whitespace-nowrap">Summora</h1>
              <p className="text-[10px] text-gray-400 -mt-0.5 whitespace-nowrap">AI Text Intelligence</p>
            </div>
          )}
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {tabs.map(tab => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => handleTabChange(tab.key)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                  active
                    ? 'bg-sky-50 text-sky-600 shadow-sm'
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                } ${!sidebarOpen && 'lg:justify-center lg:px-0'}`}
                title={tab.label}
              >
                <tab.icon className={`w-5 h-5 shrink-0 ${active ? 'text-sky-500' : 'text-gray-400 group-hover:text-gray-600'}`} />
                {sidebarOpen && (
                  <>
                    <span className="whitespace-nowrap">{tab.label}</span>
                    {active && <ChevronRight className="w-3.5 h-3.5 ml-auto text-sky-400" />}
                  </>
                )}
              </button>
            );
          })}
        </nav>

        {sidebarOpen && (
          <div className="p-4 border-t border-gray-100">
            <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-xl p-4">
              <p className="text-xs font-semibold text-sky-700 mb-1">Summora AI v1.0</p>
              <p className="text-[10px] text-sky-500">Powered by NLP + Edge Functions</p>
            </div>
          </div>
        )}
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main content */}
      <main className="flex-1 min-h-screen overflow-y-auto">
        <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-gray-100 px-5 py-3 flex items-center justify-between">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors">
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-600 capitalize">{tabs.find(t => t.key === activeTab)?.label}</span>
          </div>
          <div className="w-8" />
        </header>

        <div className="p-5 lg:p-8 max-w-6xl mx-auto">
          {renderTab()}
        </div>
      </main>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 bg-gray-800 text-white px-5 py-3 rounded-xl shadow-lg text-sm font-medium animate-fade-in z-50">
          {toast}
        </div>
      )}
    </div>
  );
}
