"""
Summora AI — Flask Backend Application
Main entry point for the API server.
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
from utils.summarizer import summarize_text
from utils.keyword_extractor import extract_keywords
from utils.insights import compute_insights
from utils.history_manager import HistoryManager
import os

app = Flask(__name__)
CORS(app)

DATA_DIR = os.path.join(os.path.dirname(__file__), 'data')
os.makedirs(DATA_DIR, exist_ok=True)

history = HistoryManager(os.path.join(DATA_DIR, 'history.json'))


@app.route('/api/summarize', methods=['POST'])
def api_summarize():
    """Summarize the given text using the specified mode."""
    data = request.get_json()
    if not data or 'text' not in data or not data['text'].strip():
        return jsonify({'error': 'No text provided'}), 400

    text = data['text']
    mode = data.get('mode', 'standard')

    if mode not in ('brief', 'standard', 'detailed'):
        return jsonify({'error': 'Invalid mode. Use: brief, standard, detailed'}), 400

    try:
        summary = summarize_text(text, mode)
        keywords = extract_keywords(text)
        insights = compute_insights(text, summary)

        result = {
            'summary': summary,
            'keywords': keywords,
            **insights,
        }

        # Save to history
        history.add(
            title=text[:80],
            original_text=text,
            summary_text=summary,
            summary_mode=mode,
            original_word_count=insights['original_word_count'],
            summary_word_count=insights['summary_word_count'],
            compression_ratio=insights['compression_ratio'],
            keywords=keywords,
            readability_score=insights['readability_score'],
            reading_time_saved=insights['reading_time_saved'],
        )

        return jsonify(result)
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/api/keywords', methods=['POST'])
def api_keywords():
    """Extract keywords from the given text."""
    data = request.get_json()
    if not data or 'text' not in data or not data['text'].strip():
        return jsonify({'error': 'No text provided'}), 400

    try:
        keywords = extract_keywords(data['text'])
        return jsonify({'keywords': keywords})
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/api/insights', methods=['POST'])
def api_insights():
    """Compute text insights including readability and compression."""
    data = request.get_json()
    if not data or 'text' not in data or not data['text'].strip():
        return jsonify({'error': 'No text provided'}), 400

    text = data['text']
    summary = data.get('summary', text)

    try:
        insights = compute_insights(text, summary)
        return jsonify(insights)
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/api/history', methods=['GET'])
def api_get_history():
    """Get all summary history items."""
    return jsonify(history.get_all())


@app.route('/api/history/<item_id>', methods=['DELETE'])
def api_delete_history(item_id):
    """Delete a specific history item."""
    success = history.delete(item_id)
    if success:
        return jsonify({'message': 'Deleted'})
    return jsonify({'error': 'Item not found'}), 404


@app.route('/api/export/txt', methods=['POST'])
def api_export_txt():
    """Export summary as plain text."""
    data = request.get_json()
    if not data or 'summary' not in data:
        return jsonify({'error': 'No summary provided'}), 400
    return jsonify({'content': data['summary'], 'filename': 'summora-summary.txt'})


@app.route('/api/health', methods=['GET'])
def api_health():
    """Health check endpoint."""
    return jsonify({'status': 'ok', 'service': 'summora-ai-backend'})


if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)
