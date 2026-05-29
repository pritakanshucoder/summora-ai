"""
Summora AI — Insights Module
Computes text analysis metrics including readability, compression ratio, and reading time.
"""

import re


def _count_words(text: str) -> int:
    """Count words in text."""
    return len(text.strip().split()) if text.strip() else 0


def _count_sentences(text: str) -> int:
    """Count sentences in text."""
    sentences = re.split(r'[.!?]+', text)
    return len([s for s in sentences if s.strip()])


def _count_syllables(word: str) -> int:
    """Estimate syllable count for a word."""
    word = word.lower().strip()
    if not word:
        return 0

    # Remove trailing 'es', 'ed', 'e' (not 'le')
    word = re.sub(r'(?:[^laeiouy]es|ed|[^laeiouy]e)$', '', word)
    syllable_matches = re.findall(r'[aeiouy]{1,2}', word)
    return max(1, len(syllable_matches))


def _flesch_kincaid_score(text: str) -> float:
    """Calculate Flesch-Kincaid readability score (0-100)."""
    words = text.strip().split()
    if not words:
        return 0

    num_words = len(words)
    num_sentences = _count_sentences(text)
    num_syllables = sum(_count_syllables(w) for w in words)

    if num_sentences == 0:
        return 0

    avg_words_per_sentence = num_words / num_sentences
    avg_syllables_per_word = num_syllables / num_words

    score = 206.835 - (1.015 * avg_words_per_sentence) - (84.6 * avg_syllables_per_word)
    return max(0, min(100, round(score)))


def _reading_time_minutes(word_count: int) -> float:
    """Estimate reading time in minutes (200 wpm average)."""
    return max(1, round(word_count / 200))


def compute_insights(original_text: str, summary_text: str) -> dict:
    """
    Compute comprehensive text analysis insights.

    Args:
        original_text: The original input text
        summary_text: The generated summary text

    Returns:
        Dictionary with analysis metrics
    """
    original_wc = _count_words(original_text)
    summary_wc = _count_words(summary_text)

    compression_ratio = 0
    if original_wc > 0:
        compression_ratio = round(((original_wc - summary_wc) / original_wc) * 100)

    readability = _flesch_kincaid_score(original_text)
    original_reading_time = _reading_time_minutes(original_wc)
    summary_reading_time = _reading_time_minutes(summary_wc)
    reading_time_saved = max(0, original_reading_time - summary_reading_time)

    return {
        "original_word_count": original_wc,
        "summary_word_count": summary_wc,
        "compression_ratio": compression_ratio,
        "readability_score": readability,
        "original_reading_time": original_reading_time,
        "summary_reading_time": summary_reading_time,
        "reading_time_saved": reading_time_saved,
    }
