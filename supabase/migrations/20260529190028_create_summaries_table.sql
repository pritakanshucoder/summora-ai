/*
  # Create summaries table for Summora AI

  1. New Tables
    - `summaries`
      - `id` (uuid, primary key)
      - `title` (text, short preview of original text)
      - `original_text` (text, full original article)
      - `summary_text` (text, AI-generated summary)
      - `summary_mode` (text, one of: brief, standard, detailed)
      - `original_word_count` (integer)
      - `summary_word_count` (integer)
      - `compression_ratio` (float, percentage reduction)
      - `keywords` (text[], extracted keywords array)
      - `readability_score` (float)
      - `reading_time_saved` (float, minutes saved)
      - `created_at` (timestamptz)
      - `user_id` (uuid, references auth.users)

  2. Security
    - Enable RLS on `summaries` table
    - Add policy for authenticated users to manage their own data
    - Add policy for anonymous users to read (demo mode)

  3. Indexes
    - Index on user_id for fast user lookups
    - Index on created_at for sorting by date
*/

CREATE TABLE IF NOT EXISTS summaries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text DEFAULT '',
  original_text text DEFAULT '',
  summary_text text DEFAULT '',
  summary_mode text DEFAULT 'standard',
  original_word_count integer DEFAULT 0,
  summary_word_count integer DEFAULT 0,
  compression_ratio float DEFAULT 0,
  keywords text[] DEFAULT '{}',
  readability_score float DEFAULT 0,
  reading_time_saved float DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  user_id uuid REFERENCES auth.users(id)
);

ALTER TABLE summaries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own summaries"
  ON summaries FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own summaries"
  ON summaries FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own summaries"
  ON summaries FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own summaries"
  ON summaries FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Anonymous users can read for demo"
  ON summaries FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anonymous users can insert for demo"
  ON summaries FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anonymous users can delete for demo"
  ON summaries FOR DELETE
  TO anon
  USING (true);

CREATE INDEX IF NOT EXISTS idx_summaries_user_id ON summaries(user_id);
CREATE INDEX IF NOT EXISTS idx_summaries_created_at ON summaries(created_at DESC);
