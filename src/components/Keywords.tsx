import { type SummarizeResult } from '../lib/summarizer';
import { Hash, Tag } from 'lucide-react';

interface Props {
  result: SummarizeResult | null;
}

export default function Keywords({ result }: Props) {
  if (!result || !result.keywords.length) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <Hash className="w-6 h-6 text-sky-500" /> Keywords
        </h1>
        <div className="flex flex-col items-center justify-center py-20 text-gray-300">
          <Hash className="w-16 h-16 mb-4" />
          <p className="text-lg font-medium">No keywords extracted</p>
          <p className="text-sm mt-1">Summarize some text first to see extracted keywords</p>
        </div>
      </div>
    );
  }

  const colors = [
    'bg-sky-100 text-sky-700 border-sky-200',
    'bg-emerald-100 text-emerald-700 border-emerald-200',
    'bg-amber-100 text-amber-700 border-amber-200',
    'bg-rose-100 text-rose-600 border-rose-200',
    'bg-teal-100 text-teal-700 border-teal-200',
    'bg-orange-100 text-orange-700 border-orange-200',
    'bg-cyan-100 text-cyan-700 border-cyan-200',
    'bg-lime-100 text-lime-700 border-lime-200',
  ];

  const maxFreq = result.keywords.length;
  const topicGroups = [
    { label: 'Primary Topics', keywords: result.keywords.slice(0, Math.ceil(result.keywords.length * 0.4)), color: 'from-sky-50 to-blue-50' },
    { label: 'Secondary Topics', keywords: result.keywords.slice(Math.ceil(result.keywords.length * 0.4), Math.ceil(result.keywords.length * 0.7)), color: 'from-emerald-50 to-green-50' },
    { label: 'Supporting Terms', keywords: result.keywords.slice(Math.ceil(result.keywords.length * 0.7)), color: 'from-amber-50 to-yellow-50' },
  ].filter(g => g.keywords.length > 0);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
        <Hash className="w-6 h-6 text-sky-500" /> Keywords
      </h1>
      <p className="text-sm text-gray-400">Key terms and topics extracted from your text</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <Tag className="w-5 h-5 text-sky-500" /> All Keywords
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {result.keywords.map((kw, i) => (
                <span
                  key={i}
                  className={`px-3.5 py-1.5 rounded-full text-sm font-medium border ${colors[i % colors.length]} hover:scale-105 transition-transform cursor-default`}
                >
                  {kw}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Frequency Visualization</h2>
            <div className="space-y-2.5">
              {result.keywords.slice(0, 10).map((kw, i) => {
                const pct = maxFreq > 0 ? Math.round(((maxFreq - i) / maxFreq) * 100) : 0;
                const barColors = ['from-sky-400 to-blue-400', 'from-emerald-400 to-green-400', 'from-amber-400 to-yellow-400', 'from-rose-400 to-pink-400'];
                return (
                  <div key={i} className="flex items-center gap-3">
                    <span className="text-sm text-gray-600 w-24 truncate font-medium">{kw}</span>
                    <div className="flex-1 h-5 bg-gray-50 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full bg-gradient-to-r ${barColors[i % barColors.length]} transition-all duration-700`}
                        style={{ width: `${pct}%` }} />
                    </div>
                    <span className="text-xs text-gray-400 w-10 text-right">{pct}%</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="space-y-5">
          {topicGroups.map((group, i) => (
            <div key={i} className={`bg-gradient-to-br ${group.color} rounded-2xl p-5 border border-gray-100`}>
              <h3 className="text-sm font-semibold text-gray-700 mb-3">{group.label}</h3>
              <div className="flex flex-wrap gap-2">
                {group.keywords.map((kw, j) => (
                  <span key={j} className="px-2.5 py-1 rounded-lg bg-white/70 text-xs font-medium text-gray-600 backdrop-blur-sm">
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          ))}

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Stats</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Total Keywords</span>
                <span className="font-semibold text-gray-700">{result.keywords.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Primary</span>
                <span className="font-semibold text-sky-600">{Math.ceil(result.keywords.length * 0.4)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Secondary</span>
                <span className="font-semibold text-emerald-600">{Math.max(0, Math.ceil(result.keywords.length * 0.3))}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
