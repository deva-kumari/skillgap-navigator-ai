from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from flask_bcrypt import Bcrypt
from itsdangerous import URLSafeTimedSerializer
from datetime import datetime

from utils import *

app = Flask(__name__)
CORS(app)

import json
import os

# CONFIG
app.config["SQLALCHEMY_DATABASE_URI"] = os.environ.get("DATABASE_URL", "sqlite:///users.db")
if app.config["SQLALCHEMY_DATABASE_URI"].startswith("postgres://"):
    app.config["SQLALCHEMY_DATABASE_URI"] = app.config["SQLALCHEMY_DATABASE_URI"].replace("postgres://", "postgresql://", 1)

app.config["SECRET_KEY"] = os.environ.get("SECRET_KEY", "supersecretkey")

db = SQLAlchemy(app)
bcrypt = Bcrypt(app)
serializer = URLSafeTimedSerializer(app.config["SECRET_KEY"])


# MODELS
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(100), unique=True)
    email = db.Column(db.String(100), unique=True, nullable=True)
    password = db.Column(db.String(200))
    is_admin = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    last_login = db.Column(db.DateTime)
    is_blocked = db.Column(db.Boolean, default=False)

class AnalysisHistory(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(100), nullable=False)
    role = db.Column(db.String(100))
    score = db.Column(db.Integer)
    matched_skills = db.Column(db.Text) # Stored as JSON string
    missing_skills = db.Column(db.Text) # Stored as JSON string
    authenticity_score = db.Column(db.Integer, default=100)
    date = db.Column(db.DateTime, default=datetime.utcnow)

class AuditLog(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user = db.Column(db.String(100))
    action = db.Column(db.String(200))
    details = db.Column(db.String(500))
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)

class FraudAlert(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(100))
    reason = db.Column(db.String(200))
    severity = db.Column(db.String(20), default="Medium")
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)


with app.app_context():
    db.create_all()


# AUTH MIDDLEWARE (Internal)
def get_user_from_token(token):
    try:
        username = serializer.loads(token, max_age=86000)
        return User.query.filter_by(username=username).first()
    except:
        return None

# SIGNUP
@app.route("/signup", methods=["POST"])
def signup():
    data = request.json
    username = data.get("username")
    password = data.get("password")
    email = data.get("email")

    if not username or not password:
        return jsonify({"error": "Enter username & password"}), 400

    if User.query.filter_by(username=username).first():
        return jsonify({"error": "User already exists"}), 400

    hashed = bcrypt.generate_password_hash(password).decode("utf-8")

    user = User(username=username, password=hashed, email=email)
    db.session.add(user)
    db.session.commit()

    return jsonify({"message": "Signup successful"})


# LOGIN
@app.route("/login", methods=["POST"])
def login():
    data = request.json
    username = data.get("username")
    password = data.get("password")

    user = User.query.filter_by(username=username).first()

    if not user:
        return jsonify({"error": "Please signup first"}), 400
    
    if user.is_blocked:
        return jsonify({"error": "Account blocked. Contact admin."}), 403

    if not bcrypt.check_password_hash(user.password, password):
        return jsonify({"error": "Incorrect password"}), 401

    user.last_login = datetime.utcnow()
    db.session.commit()

    token = serializer.dumps(username)
    
    # Log activity
    log = AuditLog(user=username, action="Login", details="User logged in successfully")
    db.session.add(log)
    db.session.commit()

    return jsonify({
        "message": "Login successful",
        "token": token,
        "is_admin": user.is_admin,
        "username": user.username
    })


# ANALYZE
@app.route("/analyze", methods=["POST"])
def analyze():
    try:
        token = request.headers.get("Authorization")
        user = get_user_from_token(token)
        if not user:
            return jsonify({"error": "Invalid token"}), 401

        file = request.files.get("resume")
        role = request.form.get("role")

        if not file or not role:
            return jsonify({"error": "Missing file or role"}), 400

        text = extract_text(file)
        skills = extract_skills(text, role)

        score, missing, matched = calculate_score(skills, role)
        learning_path, graph = generate_learning_path(missing)
        similarity = calculate_similarity(skills, role)
        interview_questions = generate_interview_questions(missing, role)

        # Basic Fraud Check (Keyword stuffing)
        auth_score = 100
        if len(text.split()) > 2000: # Suspiciously long
            auth_score -= 30
            alert = FraudAlert(username=user.username, reason="Excessive length (potential keyword stuffing)", severity="High")
            db.session.add(alert)

        # Save to history
        history_record = AnalysisHistory(
            username=user.username, 
            role=role, 
            score=score,
            matched_skills=json.dumps(matched),
            missing_skills=json.dumps(missing),
            authenticity_score=auth_score
        )
        db.session.add(history_record)
        
        log = AuditLog(user=user.username, action="Analysis", details=f"Analyzed resume for {role}")
        db.session.add(log)
        
        db.session.commit()

        return jsonify({
            "user": user.username,
            "score": score,
            "missing": missing,
            "matched": matched,
            "learning_path": learning_path,
            "graph": graph,
            "similarity": similarity,
            "interview_questions": interview_questions,
            "authenticity_score": auth_score
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500

# --- ADMIN ENDPOINTS ---

@app.route("/admin/stats", methods=["GET"])
def admin_stats():
    token = request.headers.get("Authorization")
    user = get_user_from_token(token)
    if not user or not user.is_admin:
        return jsonify({"error": "Unauthorized"}), 403
    
    total_users = User.query.count()
    total_analyses = AnalysisHistory.query.count()
    avg_score = db.session.query(db.func.avg(AnalysisHistory.score)).scalar() or 0
    fraud_alerts = FraudAlert.query.count()
    
    # Active today
    today = datetime.utcnow().date()
    active_today = User.query.filter(User.last_login >= today).count()
    
    # Top role
    top_role_query = db.session.query(AnalysisHistory.role, db.func.count(AnalysisHistory.role)).group_by(AnalysisHistory.role).order_by(db.func.count(AnalysisHistory.role).desc()).first()
    top_role = top_role_query[0] if top_role_query else "N/A"

    return jsonify({
        "totalUsers": total_users,
        "totalAnalyses": total_analyses,
        "avgScore": round(avg_score, 1),
        "fraudAlerts": fraud_alerts,
        "activeToday": active_today,
        "topRole": top_role
    })

@app.route("/admin/users", methods=["GET"])
def admin_users():
    token = request.headers.get("Authorization")
    user = get_user_from_token(token)
    if not user or not user.is_admin:
        return jsonify({"error": "Unauthorized"}), 403
    
    users = User.query.all()
    results = []
    for u in users:
        # Get latest score
        latest = AnalysisHistory.query.filter_by(username=u.username).order_by(AnalysisHistory.date.desc()).first()
        results.append({
            "id": u.id,
            "username": u.username,
            "email": u.email or "N/A",
            "is_admin": u.is_admin,
            "is_blocked": u.is_blocked,
            "created_at": u.created_at.strftime("%Y-%m-%d"),
            "last_login": u.last_login.strftime("%Y-%m-%d %H:%M") if u.last_login else "Never",
            "last_score": latest.score if latest else None,
            "last_role": latest.role if latest else "None"
        })
    return jsonify(results)

@app.route("/admin/users/block", methods=["POST"])
def admin_block_user():
    token = request.headers.get("Authorization")
    user = get_user_from_token(token)
    if not user or not user.is_admin:
        return jsonify({"error": "Unauthorized"}), 403
    
    target_id = request.json.get("userId")
    target_user = User.query.get(target_id)
    if target_user:
        target_user.is_blocked = not target_user.is_blocked
        db.session.commit()
        return jsonify({"message": "User status updated"})
    return jsonify({"error": "User not found"}), 404

@app.route("/admin/activity", methods=["GET"])
def admin_activity():
    token = request.headers.get("Authorization")
    user = get_user_from_token(token)
    if not user or not user.is_admin:
        return jsonify({"error": "Unauthorized"}), 403
    
    logs = AuditLog.query.order_by(AuditLog.timestamp.desc()).limit(50).all()
    return jsonify([{
        "user": l.user,
        "action": l.action,
        "details": l.details,
        "time": l.timestamp.strftime("%H:%M:%S")
    } for l in logs])

@app.route("/admin/seed", methods=["GET"])
def seed_admin():
    # Helper to create initial admin
    if User.query.filter_by(username="admin").first():
        return "Admin already exists"
    
    hashed = bcrypt.generate_password_hash("admin123").decode("utf-8")
    admin = User(username="admin", password=hashed, is_admin=True, email="admin@skillgap.ai")
    db.session.add(admin)
    db.session.commit()
    return "Admin created: admin / admin123"

# --- EXISTING ENDPOINTS (RESTORED) ---
@app.route("/history", methods=["GET"])
def history():
    try:
        token = request.headers.get("Authorization")
        user = get_user_from_token(token)
        if not user:
            return jsonify({"error": "Unauthorized"}), 401
        
        histories = AnalysisHistory.query.filter_by(username=user.username).order_by(AnalysisHistory.date.desc()).all()
        results = [
            {
                "id": h.id, 
                "role": h.role, 
                "score": h.score, 
                "date": h.date.strftime("%Y-%m-%d %H:%M")
            } for h in histories
        ]
        return jsonify({"history": results})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True, host='0.0.0.0', port=5000)