import { useState, useEffect } from 'react';
import { BarChart3, FileText, Clock, Zap, TrendingUp, Sparkles } from 'lucide-react';
import { fetchHistory, type HistoryItem } from '../lib/summarizer';

interface Stats {
  totalSummaries: number;
  totalWordsProcessed: number;
  avgCompression: number;
  totalTimeSaved: number;
  mostUsedMode: string;
}

export default function Dashboard() {
  const [stats, setStats] = useState<Stats>({
    totalSummaries: 0,
    totalWordsProcessed: 0,
    avgCompression: 0,
    totalTimeSaved: 0,
    mostUsedMode: 'standard',
  });
  const [recent, setRecent] = useState<HistoryItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    loadStats();
  }, []);

  async function loadStats() {
    try {
      const items = await fetchHistory();
      setRecent(items.slice(0, 5));
      if (items.length > 0) {
        const totalWords = items.reduce((s, i) => s + i.original_word_count, 0);
        const avgComp = Math.round(items.reduce((s, i) => s + i.compression_ratio, 0) / items.length);
        const totalTime = items.reduce((s, i) => s + i.reading_time_saved, 0);
        const modes: Record<string, number> = {};
        items.forEach(i => { modes[i.summary_mode] = (modes[i.summary_mode] || 0) + 1; });
        const mostUsed = Object.entries(modes).sort(([, a], [, b]) => b - a)[0][0];
        setStats({ totalSummaries: items.length, totalWordsProcessed: totalWords, avgCompression: avgComp, totalTimeSaved: totalTime, mostUsedMode: mostUsed });
      }
    } catch {
      // use defaults
    }
    setLoaded(true);
  }

  const statCards = [
    { icon: FileText, label: 'Total Summaries', value: stats.totalSummaries, color: 'bg-blue-50 text-blue-600' },
    { icon: Zap, label: 'Words Processed', value: stats.totalWordsProcessed.toLocaleString(), color: 'bg-amber-50 text-amber-600' },
    { icon: TrendingUp, label: 'Avg Compression', value: `${stats.avgCompression}%`, color: 'bg-emerald-50 text-emerald-600' },
    { icon: Clock, label: 'Time Saved', value: `${stats.totalTimeSaved} min`, color: 'bg-rose-50 text-rose-500' },
  ];

  return (
    <div className={`space-y-8 transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center shadow-md shadow-sky-200">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Welcome to Summora</h1>
          <p className="text-sm text-gray-400">Your AI-powered text intelligence workspace</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {statCards.map((card, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300 group"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className={`w-10 h-10 rounded-xl ${card.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
              <card.icon className="w-5 h-5" />
            </div>
            <p className="text-sm text-gray-400 mb-1">{card.label}</p>
            <p className="text-2xl font-bold text-gray-800">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-sky-500" />
              Word Reduction Overview
            </h2>
          </div>
          {recent.length > 0 ? (
            <div className="space-y-3">
              {recent.map((item, i) => (
                <div key={item.id} className="flex items-center gap-3">
                  <span className="text-xs text-gray-400 w-5">{i + 1}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-600 truncate max-w-[200px]">{item.title || `Summary #${i + 1}`}</span>
                      <span className="text-xs font-medium text-emerald-500">{item.compression_ratio}% reduced</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-sky-400 to-blue-400 transition-all duration-1000"
                        style={{ width: `${Math.min(100, item.compression_ratio)}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-gray-300">
              <BarChart3 className="w-12 h-12 mb-3" />
              <p className="text-sm">No summaries yet. Start summarizing to see your stats!</p>
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-500" />
            Quick Stats
          </h2>
          <div className="space-y-4">
            <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-xl p-4">
              <p className="text-xs text-sky-600 font-medium mb-1">Most Used Mode</p>
              <p className="text-lg font-bold text-sky-700 capitalize">{stats.mostUsedMode}</p>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl p-4">
              <p className="text-xs text-emerald-600 font-medium mb-1">Efficiency Score</p>
              <p className="text-lg font-bold text-emerald-700">{stats.avgCompression > 0 ? `${stats.avgCompression}%` : '--'}</p>
            </div>
            <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-4">
              <p className="text-xs text-amber-600 font-medium mb-1">Reading Time Saved</p>
              <p className="text-lg font-bold text-amber-700">{stats.totalTimeSaved > 0 ? `${stats.totalTimeSaved} min` : '--'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
