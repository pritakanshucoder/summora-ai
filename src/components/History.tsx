import { useState, useEffect } from 'react';
import { Clock, Trash2, Eye, FileText, X } from 'lucide-react';
import { fetchHistory, deleteHistoryItem, type HistoryItem } from '../lib/summarizer';

export default function History() {
  const [items, setItems] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<HistoryItem | null>(null);

  useEffect(() => { loadHistory(); }, []);

  async function loadHistory() {
    setLoading(true);
    try {
      const data = await fetchHistory();
      setItems(data);
    } catch { /* use empty list */ }
    setLoading(false);
  }

  async function handleDelete(id: string) {
    try {
      await deleteHistoryItem(id);
      setItems(prev => prev.filter(i => i.id !== id));
      if (selected?.id === id) setSelected(null);
    } catch { /* non-critical */ }
  }

  const modeColors: Record<string, string> = {
    brief: 'bg-sky-100 text-sky-600',
    standard: 'bg-emerald-100 text-emerald-600',
    detailed: 'bg-amber-100 text-amber-600',
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
        <Clock className="w-6 h-6 text-sky-500" /> History
      </h1>
      <p className="text-sm text-gray-400">Your recent summarization activity</p>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map(i => (
            <div key={i} className="bg-white rounded-2xl p-5 border border-gray-100 animate-pulse">
              <div className="h-4 bg-gray-200 rounded-full w-3/4 mb-3" />
              <div className="h-3 bg-gray-200 rounded-full w-1/2" />
            </div>
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-gray-300">
          <Clock className="w-16 h-16 mb-4" />
          <p className="text-lg font-medium">No history yet</p>
          <p className="text-sm mt-1">Your summarization history will appear here</p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item, i) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md hover:border-sky-100 transition-all duration-200 group"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <FileText className="w-4 h-4 text-sky-400 shrink-0" />
                    <span className="text-sm font-semibold text-gray-700 truncate">{item.title || 'Untitled'}</span>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${modeColors[item.summary_mode] || modeColors.standard}`}>
                      {item.summary_mode}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 line-clamp-2 mb-2">{item.summary_text.slice(0, 150)}...</p>
                  <div className="flex items-center gap-3 text-xs text-gray-400">
                    <span>{item.original_word_count} → {item.summary_word_count} words</span>
                    <span>{item.compression_ratio}% compressed</span>
                    <span>{new Date(item.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => setSelected(item)} className="p-2 rounded-lg hover:bg-sky-50 text-sky-500 transition-colors">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(item.id)} className="p-2 rounded-lg hover:bg-red-50 text-red-400 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-2xl p-6 max-w-xl w-full max-h-[80vh] overflow-y-auto shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-800">{selected.title || 'Untitled'}</h2>
              <button onClick={() => setSelected(null)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-xs font-medium text-gray-500 mb-1">Summary</p>
                <p className="text-sm text-gray-700 leading-relaxed">{selected.summary_text}</p>
              </div>
              <div className="border-t border-gray-100 pt-3 grid grid-cols-2 gap-2">
                <div className="bg-sky-50 rounded-lg p-2.5">
                  <p className="text-xs text-sky-500">Original</p>
                  <p className="text-sm font-bold text-sky-700">{selected.original_word_count} words</p>
                </div>
                <div className="bg-emerald-50 rounded-lg p-2.5">
                  <p className="text-xs text-emerald-500">Summary</p>
                  <p className="text-sm font-bold text-emerald-700">{selected.summary_word_count} words</p>
                </div>
              </div>
              {selected.keywords.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {selected.keywords.map((kw, i) => (
                    <span key={i} className="px-2 py-0.5 rounded-full bg-gray-100 text-xs text-gray-600">{kw}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
