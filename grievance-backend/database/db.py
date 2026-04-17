import os
import json
import uuid
from datetime import datetime
from pymongo import MongoClient
from pymongo.errors import PyMongoError

DATA_DIR = os.path.join(os.path.dirname(__file__), "..", "data")
FILE = os.path.join(DATA_DIR, "complaints.json")
MONGO_URI = os.environ.get("MONGODB_URI")
MONGO_DB = os.environ.get("MONGODB_DB", "grievance_db")

mongo_client = None
complaints_collection = None

if MONGO_URI:
    try:
        mongo_client = MongoClient(MONGO_URI, serverSelectionTimeoutMS=5000)
        mongo_client.server_info()
        complaints_collection = mongo_client[MONGO_DB].complaints
    except PyMongoError:
        mongo_client = None
        complaints_collection = None

if not os.path.exists(DATA_DIR):
    os.makedirs(DATA_DIR, exist_ok=True)

if not os.path.exists(FILE):
    with open(FILE, "w", encoding="utf-8") as f:
        json.dump([], f)


def _read_json():
    with open(FILE, "r", encoding="utf-8") as f:
        return json.load(f)


def _write_json(data):
    with open(FILE, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=4)


def save_complaint(data):
    if complaints_collection is not None:
        data["id"] = str(uuid.uuid4())
        data["status"] = "Pending"
        complaints_collection.insert_one(data)
        return data["id"]
    else:
        with open(FILE, "r") as f:
            complaints = json.load(f)

        data["id"] = str(uuid.uuid4())
        data["status"] = "Pending"

        complaints.append(data)

        with open(FILE, "w") as f:
            json.dump(complaints, f, indent=4)

        return data["id"]


def get_complaint(cid):
    if complaints_collection is not None:
        return complaints_collection.find_one({"id": cid})
    else:
        with open(FILE, "r") as f:
            complaints = json.load(f)

        for c in complaints:
            if c["id"] == cid:
                return c

        return None


def list_complaints():
    if complaints_collection is not None:
        return list(complaints_collection.find())
    else:
        return _read_json()


def list_complaints_by_email(email):
    if complaints_collection is not None:
        # Try to find by user_email first
        complaints = list(complaints_collection.find({"user_email": email}))
        
        # If no results and email is not empty, also check case-insensitive
        if not complaints and email:
            complaints = list(complaints_collection.find({
                "user_email": {"$regex": f"^{email}$", "$options": "i"}
            }))
        
        return complaints
    else:
        complaints = _read_json()
        return [c for c in complaints if c.get("user_email") == email or c.get("user_email", "").lower() == email.lower()]


def get_complaints_by_department(department=None):
    """Get all complaints grouped by department"""
    if complaints_collection is not None:
        if department:
            return list(complaints_collection.find({"department": department}))
        else:
            return list(complaints_collection.find())
    else:
        complaints = _read_json()
        if department:
            return [c for c in complaints if c.get("department") == department]
        return complaints


def update_complaint_status(cid, new_status, admin_notes=""):
    """Update complaint status"""
    if complaints_collection is not None:
        result = complaints_collection.update_one(
            {"id": cid},
            {"$set": {
                "status": new_status,
                "admin_notes": admin_notes,
                "updated_at": datetime.now().isoformat(),
                "updated_by_admin": True
            }}
        )
        return result.modified_count > 0
    else:
        complaints = _read_json()
        for c in complaints:
            if c["id"] == cid:
                c["status"] = new_status
                c["admin_notes"] = admin_notes
                c["updated_at"] = datetime.now().isoformat()
                c["updated_by_admin"] = True
                _write_json(complaints)
                return True
        return False