"""
Summora AI — History Manager Module
Manages summarization history using a local JSON file.
"""

import json
import os
import uuid
from datetime import datetime


class HistoryManager:
    """Manages summary history stored in a JSON file."""

    def __init__(self, filepath: str):
        self.filepath = filepath
        self._ensure_file()

    def _ensure_file(self):
        """Create the history file if it doesn't exist."""
        if not os.path.exists(self.filepath):
            os.makedirs(os.path.dirname(self.filepath), exist_ok=True)
            with open(self.filepath, 'w') as f:
                json.dump([], f)

    def _read(self) -> list[dict]:
        """Read all history items from file."""
        try:
            with open(self.filepath, 'r') as f:
                return json.load(f)
        except (json.JSONDecodeError, FileNotFoundError):
            return []

    def _write(self, data: list[dict]):
        """Write history items to file."""
        with open(self.filepath, 'w') as f:
            json.dump(data, f, indent=2, default=str)

    def add(self, **kwargs) -> dict:
        """Add a new history item."""
        items = self._read()
        item = {
            "id": str(uuid.uuid4()),
            "created_at": datetime.utcnow().isoformat(),
            **kwargs,
        }
        items.insert(0, item)

        # Keep only last 50 items
        if len(items) > 50:
            items = items[:50]

        self._write(items)
        return item

    def get_all(self) -> list[dict]:
        """Get all history items, newest first."""
        return self._read()

    def get(self, item_id: str) -> dict | None:
        """Get a specific history item by ID."""
        items = self._read()
        for item in items:
            if item["id"] == item_id:
                return item
        return None

    def delete(self, item_id: str) -> bool:
        """Delete a specific history item. Returns True if found and deleted."""
        items = self._read()
        original_len = len(items)
        items = [i for i in items if i["id"] != item_id]

        if len(items) < original_len:
            self._write(items)
            return True
        return False

    def clear(self) -> None:
        """Clear all history items."""
        self._write([])
