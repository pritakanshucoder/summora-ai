import { useState, useCallback } from 'react';
import { Sparkles, ClipboardPaste, Trash2, Copy, Check, FileText, Clock, Type, AlignLeft } from 'lucide-react';
import { summarizeText, saveToHistory, type SummarizeResult } from '../lib/summarizer';

type Mode = 'brief' | 'standard' | 'detailed';

const SAMPLE_TEXT = `Artificial intelligence has transformed the way we interact with technology. From virtual assistants that understand natural language to recommendation systems that predict our preferences, AI is deeply embedded in our daily lives. Machine learning algorithms analyze vast amounts of data to identify patterns and make predictions with remarkable accuracy. In healthcare, AI assists doctors in diagnosing diseases earlier and more accurately. Self-driving cars use computer vision and sensor fusion to navigate roads safely. Natural language processing enables machines to understand and generate human language, powering applications like chatbots and translation services. Despite these advances, challenges remain including bias in AI systems, concerns about privacy, and the need for explainable AI. Researchers continue to work on making AI more transparent, fair, and accountable. The future of AI promises even more breakthroughs as computing power increases and algorithms become more sophisticated.`;

interface Props {
  onResult: (result: SummarizeResult) => void;
  onOriginal: (text: string) => void;
  showToast: (msg: string) => void;
}

export default function Summarizer({ onResult, onOriginal, showToast }: Props) {
  const [text, setText] = useState('');
  const [mode, setMode] = useState<Mode>('standard');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SummarizeResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const charCount = text.length;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  const handleSummarize = useCallback(async () => {
    if (!text.trim()) { setError('Please enter some text to summarize.'); return; }
    setError('');
    setLoading(true);
    setResult(null);
    try {
      const res = await summarizeText(text, mode);
      setResult(res);
      onResult(res);
      onOriginal(text);
      showToast('Summary generated successfully!');
      try {
        await saveToHistory({
          title: text.slice(0, 80),
          original_text: text,
          summary_text: res.summary,
          summary_mode: mode,
          original_word_count: res.original_word_count,
          summary_word_count: res.summary_word_count,
          compression_ratio: res.compression_ratio,
          keywords: res.keywords,
          readability_score: res.readability_score,
          reading_time_saved: res.reading_time_saved,
        });
      } catch { /* history save failure is non-critical */ }
    } catch (e: any) {
      setError(e.message || 'Summarization failed. Please try again.');
    }
    setLoading(false);
  }, [text, mode]);

  const copySummary = () => {
    if (result) {
      navigator.clipboard.writeText(result.summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const modes: { key: Mode; label: string; desc: string }[] = [
    { key: 'brief', label: 'Brief', desc: '~20% of original' },
    { key: 'standard', label: 'Standard', desc: '~35% of original' },
    { key: 'detailed', label: 'Detailed', desc: '~50% of original' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-sky-500" />
          AI Summarizer
        </h1>
        <p className="text-sm text-gray-400 mt-1">Paste your text and let AI create a concise summary</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-semibold text-gray-700">Input Text</label>
              <div className="flex gap-2">
                <button onClick={() => setText(SAMPLE_TEXT)} className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-sky-50 text-sky-600 hover:bg-sky-100 transition-colors">
                  <ClipboardPaste className="w-3.5 h-3.5" /> Sample
                </button>
                <button onClick={() => { setText(''); setResult(null); setError(''); }} className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-gray-50 text-gray-500 hover:bg-gray-100 transition-colors">
                  <Trash2 className="w-3.5 h-3.5" /> Clear
                </button>
              </div>
            </div>
            <textarea
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder="Paste or type your article text here..."
              className="w-full h-56 p-4 rounded-xl border border-gray-200 bg-gray-50/50 text-gray-700 text-sm leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-sky-200 focus:border-sky-300 transition-all placeholder:text-gray-300"
            />
            <div className="flex items-center gap-4 mt-3 text-xs text-gray-400">
              <span className="flex items-center gap-1"><Type className="w-3.5 h-3.5" /> {wordCount} words</span>
              <span className="flex items-center gap-1"><AlignLeft className="w-3.5 h-3.5" /> {charCount} chars</span>
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {readingTime} min read</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <label className="text-sm font-semibold text-gray-700 mb-3 block">Summary Mode</label>
            <div className="grid grid-cols-3 gap-3">
              {modes.map(m => (
                <button
                  key={m.key}
                  onClick={() => setMode(m.key)}
                  className={`p-3 rounded-xl border-2 transition-all duration-200 text-center ${
                    mode === m.key
                      ? 'border-sky-400 bg-sky-50 shadow-sm shadow-sky-100'
                      : 'border-gray-100 bg-gray-50/50 hover:border-gray-200'
                  }`}
                >
                  <span className={`text-sm font-semibold block ${mode === m.key ? 'text-sky-600' : 'text-gray-600'}`}>{m.label}</span>
                  <span className="text-xs text-gray-400 mt-0.5 block">{m.desc}</span>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleSummarize}
            disabled={loading || !text.trim()}
            className="w-full py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-sky-500 to-blue-500 hover:from-sky-600 hover:to-blue-600 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-sky-200 hover:shadow-xl hover:shadow-sky-300 transition-all duration-300 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Summarize with AI
              </>
            )}
          </button>

          {error && (
            <div className="bg-red-50 text-red-600 text-sm rounded-xl p-3 border border-red-100">{error}</div>
          )}
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-sky-500" />
              Summary Output
            </label>
            {result && (
              <button onClick={copySummary} className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition-colors">
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            )}
          </div>
          <div className="min-h-[340px] rounded-xl bg-gray-50/50 border border-gray-100 p-4">
            {loading ? (
              <div className="space-y-3 animate-pulse">
                <div className="h-4 bg-gray-200 rounded-full w-full" />
                <div className="h-4 bg-gray-200 rounded-full w-11/12" />
                <div className="h-4 bg-gray-200 rounded-full w-4/5" />
                <div className="h-4 bg-gray-200 rounded-full w-full" />
                <div className="h-4 bg-gray-200 rounded-full w-3/4" />
                <div className="h-4 bg-gray-200 rounded-full w-5/6" />
              </div>
            ) : result ? (
              <div className="space-y-4">
                <p className="text-sm text-gray-700 leading-relaxed">{result.summary}</p>
                <div className="border-t border-gray-100 pt-3 grid grid-cols-2 gap-3">
                  <div className="bg-sky-50 rounded-lg p-2.5 text-center">
                    <p className="text-xs text-sky-500">Original</p>
                    <p className="text-sm font-bold text-sky-700">{result.original_word_count} words</p>
                  </div>
                  <div className="bg-emerald-50 rounded-lg p-2.5 text-center">
                    <p className="text-xs text-emerald-500">Summary</p>
                    <p className="text-sm font-bold text-emerald-700">{result.summary_word_count} words</p>
                  </div>
                  <div className="bg-amber-50 rounded-lg p-2.5 text-center">
                    <p className="text-xs text-amber-500">Compressed</p>
                    <p className="text-sm font-bold text-amber-700">{result.compression_ratio}%</p>
                  </div>
                  <div className="bg-rose-50 rounded-lg p-2.5 text-center">
                    <p className="text-xs text-rose-500">Time Saved</p>
                    <p className="text-sm font-bold text-rose-700">{result.reading_time_saved} min</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-72 text-gray-300">
                <FileText className="w-12 h-12 mb-3" />
                <p className="text-sm">Your summary will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
