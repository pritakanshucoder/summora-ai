import { type SummarizeResult } from '../lib/summarizer';
import { BarChart3, Clock, TrendingDown, BookOpen, Gauge, Save } from 'lucide-react';

interface Props {
  result: SummarizeResult | null;
}

function CircularProgress({ value, max, label, color, unit }: { value: number; max: number; label: string; color: string; unit: string }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  const circumference = 2 * Math.PI * 40;
  const offset = circumference - (pct / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-24 h-24">
        <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" fill="none" stroke="#f1f5f9" strokeWidth="8" />
          <circle cx="50" cy="50" r="40" fill="none" stroke={color} strokeWidth="8" strokeLinecap="round"
            strokeDasharray={circumference} strokeDashoffset={offset} className="transition-all duration-1000 ease-out" />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-bold text-gray-800">{value}<span className="text-xs text-gray-400 ml-0.5">{unit}</span></span>
        </div>
      </div>
      <span className="text-xs font-medium text-gray-500">{label}</span>
    </div>
  );
}

export default function Insights({ result }: Props) {
  if (!result) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-sky-500" /> Insights
        </h1>
        <div className="flex flex-col items-center justify-center py-20 text-gray-300">
          <BarChart3 className="w-16 h-16 mb-4" />
          <p className="text-lg font-medium">No analysis yet</p>
          <p className="text-sm mt-1">Summarize some text first to see detailed insights</p>
        </div>
      </div>
    );
  }

  const cards = [
    { icon: BookOpen, label: 'Original Length', value: result.original_word_count, unit: 'words', bg: 'bg-sky-50', iconColor: 'text-sky-500', valueColor: 'text-sky-700' },
    { icon: TrendingDown, label: 'Summary Length', value: result.summary_word_count, unit: 'words', bg: 'bg-emerald-50', iconColor: 'text-emerald-500', valueColor: 'text-emerald-700' },
    { icon: Gauge, label: 'Compression', value: result.compression_ratio, unit: '%', bg: 'bg-amber-50', iconColor: 'text-amber-500', valueColor: 'text-amber-700' },
    { icon: Clock, label: 'Time Saved', value: result.reading_time_saved, unit: 'min', bg: 'bg-rose-50', iconColor: 'text-rose-500', valueColor: 'text-rose-700' },
  ];

  const readabilityLabel = result.readability_score >= 80 ? 'Very Easy' : result.readability_score >= 60 ? 'Easy' : result.readability_score >= 40 ? 'Moderate' : result.readability_score >= 20 ? 'Difficult' : 'Very Difficult';
  const readabilityColor = result.readability_score >= 60 ? '#10b981' : result.readability_score >= 40 ? '#f59e0b' : '#ef4444';

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
        <BarChart3 className="w-6 h-6 text-sky-500" /> Insights
      </h1>
      <p className="text-sm text-gray-400">Detailed analysis of your last summarization</p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {cards.map((card, i) => (
          <div key={i} className={`${card.bg} rounded-2xl p-5 border border-gray-100 hover:shadow-md transition-all duration-300`}>
            <card.icon className={`w-5 h-5 ${card.iconColor} mb-2`} />
            <p className="text-xs text-gray-500 mb-1">{card.label}</p>
            <p className={`text-xl font-bold ${card.valueColor}`}>{card.value}<span className="text-xs text-gray-400 ml-1">{card.unit}</span></p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800 mb-6 flex items-center gap-2">
            <Gauge className="w-5 h-5 text-emerald-500" /> Readability Score
          </h2>
          <div className="flex items-center justify-around">
            <CircularProgress value={result.readability_score} max={100} label="Score" color={readabilityColor} unit="%" />
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-800">{result.readability_score}</p>
              <p className="text-sm text-gray-400 mt-1">{readabilityLabel}</p>
              <div className="mt-3 flex items-center gap-1.5">
                <Save className="w-4 h-4 text-emerald-500" />
                <span className="text-xs text-emerald-600 font-medium">{result.reading_time_saved} min saved</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800 mb-6 flex items-center gap-2">
            <TrendingDown className="w-5 h-5 text-sky-500" /> Compression Analysis
          </h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-1.5">
                <span className="text-sm text-gray-500">Original ({result.original_word_count} words)</span>
                <span className="text-sm font-medium text-sky-600">100%</span>
              </div>
              <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-sky-400 to-blue-400 transition-all duration-1000" style={{ width: '100%' }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1.5">
                <span className="text-sm text-gray-500">Summary ({result.summary_word_count} words)</span>
                <span className="text-sm font-medium text-emerald-600">{100 - result.compression_ratio}%</span>
              </div>
              <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-green-400 transition-all duration-1000"
                  style={{ width: `${100 - result.compression_ratio}%` }} />
              </div>
            </div>
            <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl p-4 mt-4">
              <p className="text-sm font-medium text-amber-700">
                Reduced by {result.compression_ratio}% — saved {result.reading_time_saved} minutes of reading time
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
