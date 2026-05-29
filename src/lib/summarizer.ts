const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

export interface SummarizeResult {
  summary: string;
  original_word_count: number;
  summary_word_count: number;
  compression_ratio: number;
  keywords: string[];
  readability_score: number;
  reading_time_saved: number;
  original_reading_time: number;
  summary_reading_time: number;
}

export async function summarizeText(text: string, mode: 'brief' | 'standard' | 'detailed'): Promise<SummarizeResult> {
  const response = await fetch(`${SUPABASE_URL}/functions/v1/summarize`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text, mode }),
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Summarization failed');
  }

  return response.json();
}

export interface HistoryItem {
  id: string;
  title: string;
  original_text: string;
  summary_text: string;
  summary_mode: string;
  original_word_count: number;
  summary_word_count: number;
  compression_ratio: number;
  keywords: string[];
  readability_score: number;
  reading_time_saved: number;
  created_at: string;
}

export async function saveToHistory(item: Omit<HistoryItem, 'id' | 'created_at'>): Promise<HistoryItem> {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/summaries`, {
    method: 'POST',
    headers: {
      'apikey': SUPABASE_ANON_KEY,
      'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
      'Prefer': 'return=representation',
    },
    body: JSON.stringify(item),
  });

  if (!response.ok) throw new Error('Failed to save history');
  const data = await response.json();
  return data[0];
}

export async function fetchHistory(): Promise<HistoryItem[]> {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/summaries?select=*&order=created_at.desc&limit=50`, {
    headers: {
      'apikey': SUPABASE_ANON_KEY,
      'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
    },
  });

  if (!response.ok) throw new Error('Failed to fetch history');
  return response.json();
}

export async function deleteHistoryItem(id: string): Promise<void> {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/summaries?id=eq.${id}`, {
    method: 'DELETE',
    headers: {
      'apikey': SUPABASE_ANON_KEY,
      'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
    },
  });

  if (!response.ok) throw new Error('Failed to delete item');
}
