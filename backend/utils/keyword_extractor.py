"""
Summora AI — Keyword Extractor Module
Extracts important keywords using frequency-based analysis with stop-word filtering.
"""

import re
import string


STOP_WORDS = {
    "the", "a", "an", "and", "or", "but", "in", "on", "at", "to", "for",
    "of", "with", "by", "from", "as", "is", "was", "are", "were", "been",
    "be", "have", "has", "had", "do", "does", "did", "will", "would",
    "could", "should", "may", "might", "shall", "can", "need", "it", "its",
    "this", "that", "these", "those", "i", "me", "my", "we", "our", "you",
    "your", "he", "him", "his", "she", "her", "they", "them", "their",
    "what", "which", "who", "whom", "when", "where", "why", "how", "all",
    "each", "every", "both", "few", "more", "most", "other", "some", "such",
    "no", "nor", "not", "only", "own", "same", "so", "than", "too", "very",
    "just", "because", "if", "about", "into", "through", "during", "before",
    "after", "above", "below", "between", "under", "again", "further",
    "then", "once", "here", "there", "any", "up", "out", "also", "many",
    "much", "however", "therefore", "thus", "although", "though", "even",
    "still", "yet", "already",
}


def extract_keywords(text: str, max_keywords: int = 15) -> list[str]:
    """
    Extract important keywords from text using frequency analysis.

    Args:
        text: Input text to analyze
        max_keywords: Maximum number of keywords to return

    Returns:
        List of keyword strings sorted by frequency (descending)
    """
    # Clean and tokenize
    text = text.lower()
    text = re.sub(rf'[{re.escape(string.punctuation)}]', ' ', text)
    words = [w.strip() for w in text.split() if w.strip()]

    # Count word frequencies (excluding stop words and short words)
    freq: dict[str, int] = {}
    for word in words:
        if word not in STOP_WORDS and len(word) > 3:
            freq[word] = freq.get(word, 0) + 1

    # Sort by frequency descending
    sorted_keywords = sorted(freq.items(), key=lambda x: x[1], reverse=True)

    return [word for word, _ in sorted_keywords[:max_keywords]]
