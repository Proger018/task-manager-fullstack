from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from datetime import datetime
import os

app = Flask(__name__)
CORS(app)

app.config["SQLALCHEMY_DATABASE_URI"] = os.environ.get("DATABASE_URL", "sqlite:///tasks.db")
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db = SQLAlchemy(app)

class Task(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text, default="")
    status = db.Column(db.String(30), default="pending")  # pending | in-progress | completed
    priority = db.Column(db.String(20), default="medium") # low | medium | high
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    def to_dict(self):
        return {
            "id": self.id,
            "title": self.title,
            "description": self.description,
            "status": self.status,
            "priority": self.priority,
            "created_at": self.created_at.isoformat(),
            "updated_at": self.updated_at.isoformat() if self.updated_at else None
        }

@app.get("/health")
def health():
    return {"status": "ok"}

@app.get("/api/tasks")
def list_tasks():
    status = request.args.get("status", "").strip()
    priority = request.args.get("priority", "").strip()

    q = Task.query
    if status:
        q = q.filter(Task.status == status)
    if priority:
        q = q.filter(Task.priority == priority)

    tasks = q.order_by(Task.created_at.desc()).all()
    return jsonify([t.to_dict() for t in tasks])

@app.post("/api/tasks")
def create_task():
    data = request.get_json(force=True, silent=True) or {}
    title = (data.get("title") or "").strip()
    if not title:
        return jsonify({"error": "title is required"}), 400

    task = Task(
        title=title,
        description=(data.get("description") or "").strip(),
        status=(data.get("status") or "pending").strip(),
        priority=(data.get("priority") or "medium").strip(),
    )
    db.session.add(task)
    db.session.commit()
    return jsonify(task.to_dict()), 201

@app.put("/api/tasks/<int:task_id>")
def update_task(task_id: int):
    task = Task.query.get_or_404(task_id)
    data = request.get_json(force=True, silent=True) or {}

    if "title" in data:
        task.title = (data.get("title") or "").strip() or task.title
    if "description" in data:
        task.description = (data.get("description") or "").strip()
    if "status" in data:
        task.status = (data.get("status") or task.status).strip()
    if "priority" in data:
        task.priority = (data.get("priority") or task.priority).strip()

    db.session.commit()
    return jsonify(task.to_dict())

@app.delete("/api/tasks/<int:task_id>")
def delete_task(task_id: int):
    task = Task.query.get_or_404(task_id)
    db.session.delete(task)
    db.session.commit()
    return "", 204

@app.cli.command("init-db")
def init_db():
    db.create_all()
    print("Database initialized.")

@app.cli.command("seed-db")
def seed_db():
    db.create_all()
    samples = [
        Task(title="Lebenslauf aktualisieren", description="CV für Ausbildung finalisieren", status="pending", priority="high"),
        Task(title="GitHub Profil aufräumen", description="README, Projekte, Pins", status="in-progress", priority="medium"),
        Task(title="B2 Prüfungsvorbereitung", description="Teil 2/3 sprechen üben", status="pending", priority="high"),
        Task(title="Sportplan", description="3x pro Woche Training", status="completed", priority="low"),
    ]
    for t in samples:
        db.session.add(t)
    db.session.commit()
    print("Seed data inserted.")

if __name__ == "__main__":
    with app.app_context():
        db.create_all()
    app.run(host="127.0.0.1", port=5000, debug=True)
