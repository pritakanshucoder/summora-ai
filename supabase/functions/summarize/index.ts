import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface SummarizeRequest {
  text: string;
  mode: "brief" | "standard" | "detailed";
}

function extractKeywords(text: string, maxKeywords: number = 15): string[] {
  const stopWords = new Set([
    "the", "a", "an", "and", "or", "but", "in", "on", "at", "to", "for",
    "of", "with", "by", "from", "as", "is", "was", "are", "were", "been",
    "be", "have", "has", "had", "do", "does", "did", "will", "would",
    "could", "should", "may", "might", "shall", "can", "need", "dare",
    "ought", "used", "it", "its", "this", "that", "these", "those",
    "i", "me", "my", "myself", "we", "our", "ours", "ourselves", "you",
    "your", "yours", "yourself", "yourselves", "he", "him", "his",
    "she", "her", "hers", "they", "them", "their", "theirs", "what",
    "which", "who", "whom", "when", "where", "why", "how", "all",
    "each", "every", "both", "few", "more", "most", "other", "some",
    "such", "no", "nor", "not", "only", "own", "same", "so", "than",
    "too", "very", "just", "because", "if", "about", "into", "through",
    "during", "before", "after", "above", "below", "between", "under",
    "again", "further", "then", "once", "here", "there", "any", "up",
    "out", "also", "many", "much", "however", "therefore", "thus",
    "hence", "nevertheless", "nonetheless", "meanwhile", "furthermore",
    "moreover", "although", "though", "even", "still", "yet", "already",
  ]);

  const words = text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/);
  const freq: Record<string, number> = {};
  for (const word of words) {
    const clean = word.trim();
    if (clean.length > 3 && !stopWords.has(clean)) {
      freq[clean] = (freq[clean] || 0) + 1;
    }
  }
  return Object.entries(freq)
    .sort(([, a], [, b]) => b - a)
    .slice(0, maxKeywords)
    .map(([word]) => word);
}

function calculateReadability(text: string): number {
  const words = text.split(/\s+/).filter(w => w.length > 0);
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const syllables = words.reduce((count, word) => {
    const w = word.toLowerCase().replace(/[^a-z]/g, "");
    let syl = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "").match(/[aeiouy]{1,2}/g);
    return count + (syl ? Math.max(1, syl.length) : 1);
  }, 0);

  if (words.length === 0 || sentences.length === 0) return 0;

  const avgWordsPerSentence = words.length / sentences.length;
  const avgSyllablesPerWord = syllables / words.length;
  const score = 206.835 - (1.015 * avgWordsPerSentence) - (84.6 * avgSyllablesPerWord);
  return Math.max(0, Math.min(100, Math.round(score)));
}

function sentenceSummarize(text: string, mode: string): string {
  const sentences = text.split(/(?<=[.!?])\s+/).filter(s => s.trim().length > 0);
  if (sentences.length <= 2) return text;

  const wordFreq: Record<string, number> = {};
  const stopWords = new Set([
    "the", "a", "an", "and", "or", "but", "in", "on", "at", "to", "for",
    "of", "with", "by", "from", "is", "was", "are", "were", "been", "be",
    "have", "has", "had", "this", "that", "these", "those", "it", "its",
  ]);

  const allWords = text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/);
  for (const w of allWords) {
    if (w.length > 3 && !stopWords.has(w)) {
      wordFreq[w] = (wordFreq[w] || 0) + 1;
    }
  }

  const maxFreq = Math.max(...Object.values(wordFreq), 1);
  const scored = sentences.map((sentence, idx) => {
    const words = sentence.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/);
    let score = words.reduce((s, w) => s + ((wordFreq[w] || 0) / maxFreq), 0);
    score += idx === 0 ? 0.5 : 0;
    score += idx === sentences.length - 1 ? 0.3 : 0;
    if (words.length > 3 && words.length < 30) score += 0.2;
    return { sentence, score, idx };
  });

  scored.sort((a, b) => b.score - a.score);

  let count: number;
  if (mode === "brief") count = Math.max(1, Math.ceil(sentences.length * 0.2));
  else if (mode === "detailed") count = Math.max(2, Math.ceil(sentences.length * 0.5));
  else count = Math.max(2, Math.ceil(sentences.length * 0.35));

  const selected = scored.slice(0, count).sort((a, b) => a.idx - b.idx);
  return selected.map(s => s.sentence).join(" ");
}

function getReadingTime(wordCount: number): number {
  return Math.max(1, Math.round(wordCount / 200));
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const { text, mode }: SummarizeRequest = await req.json();

    if (!text || text.trim().length === 0) {
      return new Response(JSON.stringify({ error: "No text provided" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const summary = sentenceSummarize(text, mode || "standard");
    const originalWords = text.trim().split(/\s+/).filter(w => w.length > 0).length;
    const summaryWords = summary.trim().split(/\s+/).filter(w => w.length > 0).length;
    const compressionRatio = originalWords > 0 ? Math.round(((originalWords - summaryWords) / originalWords) * 100) : 0;
    const keywords = extractKeywords(text);
    const readability = calculateReadability(text);
    const readingTimeSaved = Math.max(0, getReadingTime(originalWords) - getReadingTime(summaryWords));

    const data = {
      summary,
      original_word_count: originalWords,
      summary_word_count: summaryWords,
      compression_ratio: compressionRatio,
      keywords,
      readability_score: readability,
      reading_time_saved: readingTimeSaved,
      original_reading_time: getReadingTime(originalWords),
      summary_reading_time: getReadingTime(summaryWords),
    };

    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
