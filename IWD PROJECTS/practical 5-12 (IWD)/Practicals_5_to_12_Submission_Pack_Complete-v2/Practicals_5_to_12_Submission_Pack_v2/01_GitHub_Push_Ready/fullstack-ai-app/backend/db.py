import os
from datetime import datetime, timezone
from uuid import uuid4
from dotenv import load_dotenv

load_dotenv()

try:
    from pymongo import MongoClient
    from bson import ObjectId
    PYMONGO_AVAILABLE = True
except ImportError:
    PYMONGO_AVAILABLE = False
    ObjectId = None


class Database:
    """MongoDB wrapper with graceful in-memory fallback for offline/lab demos."""

    def __init__(self):
        self.mongo_uri = os.getenv("MONGO_URI", "mongodb://localhost:27017")
        self.db_name = os.getenv("DB_NAME", "ai_fullstack")
        self.connected = False
        self.collection = None
        self._memory_store = []

        if PYMONGO_AVAILABLE:
            try:
                client = MongoClient(self.mongo_uri, serverSelectionTimeoutMS=2500)
                client.admin.command("ping")
                db = client[self.db_name]
                self.collection = db["predictions"]
                self.connected = True
                print(f"[DB] Connected to MongoDB: {self.db_name}")
            except Exception as exc:
                print(f"[DB] MongoDB unavailable ({exc}). Using in-memory fallback store.")
                self._seed_memory()
        else:
            print("[DB] PyMongo not installed. Using in-memory fallback store.")
            self._seed_memory()

    def _seed_memory(self):
        """Seed sample records in fallback mode so dashboard charts have initial data."""
        if self._memory_store:
            return
        samples = [
            ("I love this application, it is super fast!", "POSITIVE", 0.9921, "sentiment"),
            ("The dashboard interface is clean and useful.", "POSITIVE", 0.9745, "sentiment"),
            ("I am very disappointed with the slow response.", "NEGATIVE", 0.9682, "sentiment"),
            ("The product is okay, nothing special.", "NEUTRAL", 0.7810, "sentiment"),
        ]
        for text, label, confidence, pred_type in samples:
            self._memory_store.append({
                "id": str(uuid4()),
                "type": pred_type,
                "input": text,
                "label": label,
                "confidence": confidence,
                "created_at": datetime.now(timezone.utc).isoformat(),
            })

    @staticmethod
    def _serialize(doc):
        item = dict(doc)
        if "_id" in item:
            item["id"] = str(item.pop("_id"))
        return item

    def insert_prediction(self, record):
        payload = {
            "type": record.get("type", "sentiment"),
            "input": record.get("input", ""),
            "label": record.get("label", "NEUTRAL"),
            "confidence": round(float(record.get("confidence", 0.0)), 4),
            "metadata": record.get("metadata", {}),
            "created_at": datetime.now(timezone.utc).isoformat(),
        }
        if self.connected and self.collection is not None:
            result = self.collection.insert_one(payload)
            payload["id"] = str(result.inserted_id)
            payload.pop("_id", None)
            return payload

        payload["id"] = str(uuid4())
        self._memory_store.insert(0, payload)
        return payload

    def list_predictions(self, limit=100):
        if self.connected and self.collection is not None:
            docs = self.collection.find().sort("created_at", -1).limit(limit)
            return [self._serialize(doc) for doc in docs]
        return list(self._memory_store[:limit])

    def update_prediction(self, pred_id, updates):
        allowed = {k: v for k, v in updates.items() if k in ("label", "input")}
        if not allowed:
            return None

        if self.connected and self.collection is not None:
            try:
                oid = ObjectId(pred_id)
            except Exception:
                return None
            res = self.collection.find_one_and_update(
                {"_id": oid},
                {"$set": allowed},
                return_document=True,
            )
            return self._serialize(res) if res else None

        for item in self._memory_store:
            if item["id"] == pred_id:
                item.update(allowed)
                return item
        return None

    def delete_prediction(self, pred_id):
        if self.connected and self.collection is not None:
            try:
                oid = ObjectId(pred_id)
            except Exception:
                return False
            res = self.collection.delete_one({"_id": oid})
            return res.deleted_count > 0

        before = len(self._memory_store)
        self._memory_store = [item for item in self._memory_store if item["id"] != pred_id]
        return len(self._memory_store) < before


db = Database()
