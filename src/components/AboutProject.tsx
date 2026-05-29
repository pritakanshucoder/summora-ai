import { Code2, Brain, Database, Palette, Rocket, Lightbulb, Github, Linkedin } from 'lucide-react';

export default function AboutProject() {
  const techStack = [
    { icon: Code2, label: 'React + TypeScript', desc: 'Modern frontend with type safety', color: 'bg-sky-50 text-sky-600' },
    { icon: Palette, label: 'Tailwind CSS', desc: 'Utility-first CSS framework', color: 'bg-emerald-50 text-emerald-600' },
    { icon: Brain, label: 'NLP Summarization', desc: 'Extractive text summarization engine', color: 'bg-amber-50 text-amber-600' },
    { icon: Database, label: 'Supabase', desc: 'PostgreSQL database + edge functions', color: 'bg-teal-50 text-teal-600' },
  ];

  const features = [
    'AI-powered extractive text summarization with 3 modes',
    'Real-time readability analysis with Flesch-Kincaid scoring',
    'Keyword extraction with frequency visualization',
    'Full history management with Supabase persistence',
    'Multi-format export (TXT, PDF, Clipboard)',
    'Responsive design with smooth animations',
  ];

  const futureScope = [
    'Abstractive summarization using transformer models (BART/T5)',
    'Real-time collaborative summarization workspace',
    'Document upload support (PDF, DOCX)',
    'Multi-language summarization support',
    'Chrome extension for in-page summarization',
    'User authentication with personal dashboards',
  ];

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="bg-gradient-to-br from-sky-50 via-white to-blue-50 rounded-2xl p-8 border border-gray-100 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center shadow-md shadow-sky-200">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Summora AI</h1>
            <p className="text-sm text-gray-400">Intelligent Text Summarization Workspace</p>
          </div>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed">
          Summora AI is a premium, AI-powered text summarization workspace designed to transform long-form content into concise, actionable insights. Built with modern web technologies and NLP techniques, it provides an elegant interface for summarization, keyword extraction, readability analysis, and multi-format export.
        </p>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <Code2 className="w-5 h-5 text-sky-500" /> Technologies Used
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {techStack.map((t, i) => (
            <div key={i} className={`${t.color} rounded-xl p-4 border border-gray-100`}>
              <t.icon className="w-5 h-5 mb-2" />
              <p className="text-sm font-semibold">{t.label}</p>
              <p className="text-xs opacity-70 mt-0.5">{t.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <Rocket className="w-5 h-5 text-emerald-500" /> Features
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {features.map((f, i) => (
            <div key={i} className="flex items-start gap-2 p-2">
              <div className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-1.5 shrink-0" />
              <span className="text-sm text-gray-600">{f}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <Brain className="w-5 h-5 text-amber-500" /> AI Model
        </h2>
        <p className="text-sm text-gray-600 leading-relaxed">
          The current implementation uses an <strong>extractive summarization</strong> approach with sentence scoring based on word frequency analysis, positional heuristics, and length optimization. This runs serverlessly via Supabase Edge Functions. The system calculates Flesch-Kincaid readability scores and extracts keywords using frequency-based analysis with stop-word filtering.
        </p>
        <div className="mt-3 bg-amber-50 rounded-xl p-3">
          <p className="text-xs text-amber-700">Planned upgrade: Integration with Hugging Face transformer models (BART/T5) for abstractive summarization via a Flask Python backend.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-amber-500" /> Future Improvements
        </h2>
        <div className="space-y-2">
          {futureScope.map((f, i) => (
            <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
              <span className="w-6 h-6 rounded-full bg-gradient-to-br from-sky-100 to-blue-100 flex items-center justify-center text-xs font-bold text-sky-600">{i + 1}</span>
              <span className="text-sm text-gray-600">{f}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">Developer</h2>
        <p className="text-sm text-gray-600 leading-relaxed mb-4">
          Built as an internship project demonstrating full-stack development with AI/NLP integration, modern frontend architecture, and cloud database management.
        </p>
        <div className="flex items-center gap-3">
          <a href="#" className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-gray-800 text-white hover:bg-gray-700 transition-colors">
            <Github className="w-3.5 h-3.5" /> GitHub
          </a>
          <a href="#" className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-sky-600 text-white hover:bg-sky-700 transition-colors">
            <Linkedin className="w-3.5 h-3.5" /> LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
}
