import os
from datetime import datetime, timezone
from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from pymongo.errors import PyMongoError

# Import ML logic
from utils.predictor import smart_predict, get_sentiment, get_priority, clean_text

# Import DB functions
from database.db import save_complaint, get_complaint, list_complaints, list_complaints_by_email, get_complaints_by_department, update_complaint_status

app = Flask(__name__)
CORS(app)

# -------------------------------
# MongoDB Connection
# -------------------------------
MONGODB_URI = os.environ.get(
    "MONGODB_URI",
    "mongodb+srv://nitinshelake23:Nitin8444@cluster0.ziwjzsw.mongodb.net/grievance_portal?retryWrites=true&w=majority"
)
MONGODB_DB = "grievance_portal"

mongo_client = None
users_collection = None

try:
    mongo_client = MongoClient(MONGODB_URI, serverSelectionTimeoutMS=5000)
    mongo_client.server_info()
    db = mongo_client[MONGODB_DB]
    users_collection = db["users"]
    print("✅ Connected to MongoDB!")
except PyMongoError as e:
    print(f"⚠️ MongoDB not available: {e}")
    users_collection = None

# In-memory fallback
in_memory_users = {}
in_memory_sessions = {}
in_memory_admin_sessions = {}

# Admin credentials
ADMIN_EMAIL = "omtaralekar0019@gmail.com"
ADMIN_PASSWORD = "192817@om"

# -------------------------------
# Home
# -------------------------------
@app.route("/")
def home():
    return "loksamadhan Backend Running 🚀"

# -------------------------------
# Register
# -------------------------------
@app.route("/register", methods=["POST"])
def register():
    data = request.json or {}
    email = data.get("email", "").strip()
    password = data.get("password", "").strip()
    name = data.get("name", "").strip()
    phone = data.get("phone", "").strip()

    if not email or not password or not name:
        return jsonify({"error": "Email, password, and name are required"}), 400

    # MongoDB
    if users_collection is not None:
        existing = users_collection.find_one({"email": email})
        if existing:
            return jsonify({"error": "Email already registered"}), 400

        users_collection.insert_one({
            "email": email,
            "name": name,
            "phone": phone,
            "password": password,
            "created_at": datetime.now(timezone.utc).isoformat(),
        })
    else:
        # In-memory
        if email in in_memory_users:
            return jsonify({"error": "Email already registered"}), 400

        in_memory_users[email] = {
            "email": email,
            "name": name,
            "phone": phone,
            "password": password,
        }

    return jsonify({"message": "Registration successful"}), 201

# -------------------------------
# Login
# -------------------------------
@app.route("/login", methods=["POST"])
def login():
    data = request.json or {}
    email = data.get("email", "").strip()
    password = data.get("password", "").strip()

    if not email or not password:
        return jsonify({"error": "Email and password required"}), 400

    # MongoDB
    if users_collection is not None:
        user = users_collection.find_one({"email": email})
    else:
        user = in_memory_users.get(email)

    if not user or user["password"] != password:
        return jsonify({"error": "Invalid email or password"}), 401

    session_id = str(datetime.now().timestamp())

    if users_collection is not None:
        db["sessions"].insert_one({
            "session_id": session_id,
            "email": email
        })
    else:
        in_memory_sessions[session_id] = {"email": email}

    return jsonify({
        "message": "Login successful",
        "session_id": session_id,
        "user": {
            "email": email,
            "name": user["name"]
        }
    })

# -------------------------------
# Admin Login
# -------------------------------
@app.route("/admin/login", methods=["POST"])
def admin_login():
    data = request.json or {}
    email = data.get("email", "").strip()
    password = data.get("password", "").strip()

    if not email or not password:
        return jsonify({"error": "Email and password required"}), 400

    # Verify admin credentials
    if email != ADMIN_EMAIL or password != ADMIN_PASSWORD:
        return jsonify({"error": "Invalid admin credentials"}), 401

    admin_session_id = str(datetime.now().timestamp()) + "_admin"

    if users_collection is not None:
        db["admin_sessions"].insert_one({
            "session_id": admin_session_id,
            "email": email,
            "created_at": datetime.now(timezone.utc).isoformat()
        })
    else:
        in_memory_admin_sessions[admin_session_id] = {
            "email": email,
            "created_at": datetime.now(timezone.utc).isoformat()
        }

    return jsonify({
        "message": "Admin login successful",
        "session_id": admin_session_id,
        "admin": {
            "email": email,
            "name": "Admin"
        }
    }), 200

# Helper function to verify admin session
def verify_admin_session(session_id):
    if users_collection is not None:
        session = db["admin_sessions"].find_one({"session_id": session_id})
        return session is not None
    else:
        return session_id in in_memory_admin_sessions

# -------------------------------
# Predict
# -------------------------------
@app.route("/predict", methods=["POST"])
def predict():
    data = request.json or {}
    text = data.get("text", "")

    return jsonify({
        "department": smart_predict(text),
        "sentiment": get_sentiment(text),
        "priority": get_priority(text),
    })

# -------------------------------
# Submit Complaint
# -------------------------------
@app.route("/submit", methods=["POST"])
def submit():
    data = request.json or {}
    text = data.get("text", "")
    user_name = data.get("user_name", "Anonymous")
    user_email = data.get("user_email", "")

    if not text:
        return jsonify({"error": "Text required"}), 400

    complaint = {
        "text": text,
        "user_name": user_name,
        "user_email": user_email,
        "department": smart_predict(text),
        "sentiment": get_sentiment(text),
        "priority": get_priority(text),
        "created_at": datetime.now(timezone.utc).isoformat(),
    }

    cid = save_complaint(complaint)

    return jsonify({
        "message": "Submitted",
        "id": cid
    })

# -------------------------------
# Track
# -------------------------------
@app.route("/track/<cid>", methods=["GET"])
def track(cid):
    complaint = get_complaint(cid)
    if not complaint:
        return jsonify({"error": "Not found"}), 404
    return jsonify(complaint)

# -------------------------------
# List Complaints
# -------------------------------
@app.route("/complaints", methods=["GET"])
def complaints():
    return jsonify(list_complaints())

# -------------------------------
# List User Complaints
# -------------------------------
@app.route("/complaints/user/<email>", methods=["GET"])
def user_complaints(email):
    return jsonify(list_complaints_by_email(email))

# -------------------------------
# Admin: Get Complaints by Department
# -------------------------------
@app.route("/admin/complaints", methods=["GET"])
def admin_complaints():
    session_id = request.headers.get("Authorization", "").replace("Bearer ", "")
    
    if not verify_admin_session(session_id):
        return jsonify({"error": "Unauthorized. Admin login required"}), 401
    
    department = request.args.get("department", None)
    complaints_list = get_complaints_by_department(department)
    
    if department is None:
        # Group by department
        grouped = {}
        for complaint in complaints_list:
            dept = complaint.get("department", "Unknown")
            if dept not in grouped:
                grouped[dept] = []
            grouped[dept].append(complaint)
        return jsonify(grouped), 200
    
    return jsonify(complaints_list), 200

# -------------------------------
# Admin: Update Complaint Status
# -------------------------------
@app.route("/admin/complaints/<cid>/status", methods=["PUT"])
def update_status(cid):
    session_id = request.headers.get("Authorization", "").replace("Bearer ", "")
    
    if not verify_admin_session(session_id):
        return jsonify({"error": "Unauthorized. Admin login required"}), 401
    
    data = request.json or {}
    new_status = data.get("status", "").strip()
    admin_notes = data.get("notes", "").strip()
    
    if not new_status:
        return jsonify({"error": "Status is required"}), 400
    
    # Valid statuses
    valid_statuses = ["Pending", "In Progress", "Resolved", "Rejected"]
    if new_status not in valid_statuses:
        return jsonify({"error": f"Invalid status. Must be one of: {', '.join(valid_statuses)}"}), 400
    
    success = update_complaint_status(cid, new_status, admin_notes)
    
    if not success:
        return jsonify({"error": "Complaint not found"}), 404
    
    # Get updated complaint
    updated_complaint = get_complaint(cid)
    
    return jsonify({
        "message": "Status updated successfully",
        "complaint": updated_complaint
    }), 200

# -------------------------------
# Admin: Get Dashboard Stats
# -------------------------------
@app.route("/admin/stats", methods=["GET"])
def admin_stats():
    session_id = request.headers.get("Authorization", "").replace("Bearer ", "")
    
    if not verify_admin_session(session_id):
        return jsonify({"error": "Unauthorized. Admin login required"}), 401
    
    all_complaints = list_complaints()
    
    stats = {
        "total_complaints": len(all_complaints),
        "pending": len([c for c in all_complaints if c.get("status") == "Pending"]),
        "in_progress": len([c for c in all_complaints if c.get("status") == "In Progress"]),
        "resolved": len([c for c in all_complaints if c.get("status") == "Resolved"]),
        "rejected": len([c for c in all_complaints if c.get("status") == "Rejected"]),
        "high_priority": len([c for c in all_complaints if c.get("priority") == "High"]),
        "negative_sentiment": len([c for c in all_complaints if c.get("sentiment") == "Negative"]),
        "departments": {}
    }
    
    # Count by department
    for complaint in all_complaints:
        dept = complaint.get("department", "Unknown")
        if dept not in stats["departments"]:
            stats["departments"][dept] = 0
        stats["departments"][dept] += 1
    
    return jsonify(stats), 200

# -------------------------------
# Run
# -------------------------------
if __name__ == "__main__":
    app.run(debug=True)