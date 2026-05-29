"""
Summora AI — Text Summarizer Module
Extractive summarization using sentence scoring based on word frequency.
Supports brief, standard, and detailed modes.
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


def _split_sentences(text: str) -> list[str]:
    """Split text into sentences."""
    sentences = re.split(r'(?<=[.!?])\s+', text.strip())
    return [s.strip() for s in sentences if s.strip()]


def _tokenize(text: str) -> list[str]:
    """Tokenize and clean text."""
    text = text.lower()
    text = re.sub(rf'[{re.escape(string.punctuation)}]', ' ', text)
    return [w for w in text.split() if w.strip()]


def _compute_word_freq(tokens: list[str]) -> dict[str, float]:
    """Compute normalized word frequency."""
    freq: dict[str, int] = {}
    for word in tokens:
        if word not in STOP_WORDS and len(word) > 3:
            freq[word] = freq.get(word, 0) + 1

    if not freq:
        return {}

    max_freq = max(freq.values())
    return {w: f / max_freq for w, f in freq.items()}


def summarize_text(text: str, mode: str = "standard") -> str:
    """
    Summarize text using extractive sentence scoring.

    Args:
        text: The input text to summarize
        mode: One of 'brief' (~20%), 'standard' (~35%), 'detailed' (~50%)

    Returns:
        The generated summary string
    """
    sentences = _split_sentences(text)
    if len(sentences) <= 2:
        return text

    tokens = _tokenize(text)
    word_freq = _compute_word_freq(tokens)

    # Score each sentence
    scored = []
    for idx, sentence in enumerate(sentences):
        sent_tokens = _tokenize(sentence)
        if not sent_tokens:
            continue

        score = sum(word_freq.get(w, 0) for w in sent_tokens)

        # Positional bonuses
        if idx == 0:
            score += 0.5
        if idx == len(sentences) - 1:
            score += 0.3

        # Length preference: not too short, not too long
        if 3 < len(sent_tokens) < 30:
            score += 0.2

        scored.append({"sentence": sentence, "score": score, "idx": idx})

    # Sort by score descending
    scored.sort(key=lambda x: x["score"], reverse=True)

    # Select top sentences based on mode
    mode_ratios = {"brief": 0.2, "standard": 0.35, "detailed": 0.5}
    ratio = mode_ratios.get(mode, 0.35)
    count = max(1, int(len(sentences) * ratio))

    # Re-order selected sentences by original position
    selected = sorted(scored[:count], key=lambda x: x["idx"])

    return " ".join(s["sentence"] for s in selected)
