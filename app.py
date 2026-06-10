from __future__ import annotations

import sqlite3
import uuid
from pathlib import Path

from flask import (
    Flask,
    abort,
    g,
    jsonify,
    redirect,
    render_template,
    request,
    send_from_directory,
    url_for,
)
from werkzeug.utils import secure_filename

BASE_DIR = Path(__file__).resolve().parent
DATABASE_PATH = BASE_DIR / "helperhub.db"
UPLOADS_DIR = BASE_DIR / "uploads"
ALLOWED_EXTENSIONS = {".png", ".jpg", ".jpeg", ".gif", ".webp"}

app = Flask(__name__, static_folder=".", static_url_path="")
app.config["MAX_CONTENT_LENGTH"] = 8 * 1024 * 1024


def get_connection() -> sqlite3.Connection:
    if "db" not in g:
        connection = sqlite3.connect(DATABASE_PATH)
        connection.row_factory = sqlite3.Row
        connection.execute("PRAGMA foreign_keys = ON")
        g.db = connection

    return g.db


@app.teardown_appcontext
def close_connection(_: object | None) -> None:
    connection = g.pop("db", None)
    if connection is not None:
        connection.close()


def init_db() -> None:
    UPLOADS_DIR.mkdir(exist_ok=True)
    connection = sqlite3.connect(DATABASE_PATH)
    connection.execute("PRAGMA foreign_keys = ON")
    connection.executescript(
        """
        CREATE TABLE IF NOT EXISTS architectural_patterns (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            summary TEXT NOT NULL,
            author_name TEXT NOT NULL DEFAULT 'Anonymous',
            tag TEXT NOT NULL DEFAULT 'Community',
            image_filename TEXT,
            votes INTEGER NOT NULL DEFAULT 0,
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS pattern_comments (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            pattern_id INTEGER NOT NULL,
            author_name TEXT NOT NULL DEFAULT 'Anonymous',
            body TEXT NOT NULL,
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (pattern_id) REFERENCES architectural_patterns(id) ON DELETE CASCADE
        );
        """
    )

    pattern_count = connection.execute(
        "SELECT COUNT(*) FROM architectural_patterns"
    ).fetchone()[0]
    if pattern_count == 0:
        connection.execute(
            """
            INSERT INTO architectural_patterns (title, summary, author_name, tag, votes)
            VALUES
                (?, ?, ?, ?, ?),
                (?, ?, ?, ?, ?)
            """,
            (
                "Modular monolith for internal platforms",
                "Keep help requests, profiles, design patterns, and reputation in one deployable application while preserving clear internal domain boundaries.",
                "Platform guild",
                "Platform",
                32,
                "Teams-first contact pattern",
                "Start with Teams chat deep links for rapid helper hand-off, then layer richer collaboration features after the core matching workflow is stable.",
                "Collaboration guild",
                "Integration",
                19,
            ),
        )
        connection.execute(
            """
            INSERT INTO pattern_comments (pattern_id, author_name, body)
            VALUES
                (1, 'Sara N', 'Strong fit for the prototype because it keeps identity, moderation, and reporting in one boundary.'),
                (2, 'Mikael H', 'Useful for the MVP. We can keep bot notifications as a later enhancement.')
            """
        )

    connection.commit()
    connection.close()


def allowed_file(filename: str) -> bool:
    return Path(filename).suffix.lower() in ALLOWED_EXTENSIONS


def pattern_to_dict(row: sqlite3.Row, comments: list[dict]) -> dict:
    image_filename = row["image_filename"]
    return {
        "id": row["id"],
        "title": row["title"],
        "summary": row["summary"],
        "author_name": row["author_name"],
        "tag": row["tag"],
        "votes": row["votes"],
        "created_at": row["created_at"],
        "image_url": f"/uploads/{image_filename}" if image_filename else None,
        "comments": comments,
    }


def get_pattern_or_404(pattern_id: int) -> sqlite3.Row:
    pattern = get_connection().execute(
        "SELECT * FROM architectural_patterns WHERE id = ?",
        (pattern_id,),
    ).fetchone()
    if pattern is None:
        abort(404)
    return pattern


@app.route("/api/patterns", methods=["GET"])
def list_patterns():
    connection = get_connection()
    pattern_rows = connection.execute(
        """
        SELECT *
        FROM architectural_patterns
        ORDER BY datetime(created_at) DESC, id DESC
        """
    ).fetchall()

    comment_rows = connection.execute(
        """
        SELECT *
        FROM pattern_comments
        ORDER BY datetime(created_at) ASC, id ASC
        """
    ).fetchall()

    comments_by_pattern: dict[int, list[dict]] = {}
    for row in comment_rows:
        comments_by_pattern.setdefault(row["pattern_id"], []).append(
            {
                "id": row["id"],
                "author_name": row["author_name"],
                "body": row["body"],
                "created_at": row["created_at"],
            }
        )

    patterns = [
        pattern_to_dict(row, comments_by_pattern.get(row["id"], []))
        for row in pattern_rows
    ]
    return jsonify({"patterns": patterns})


@app.route("/api/patterns", methods=["POST"])
def create_pattern():
    title = (request.form.get("title") or "").strip()
    summary = (request.form.get("summary") or "").strip()
    author_name = (request.form.get("authorName") or "Anonymous").strip() or "Anonymous"
    drawing = request.files.get("drawing")

    if not title:
        return jsonify({"error": "A pattern title is required."}), 400
    if not summary:
        return jsonify({"error": "A short explanation is required."}), 400

    image_filename: str | None = None
    if drawing and drawing.filename:
        safe_name = secure_filename(drawing.filename)
        if not allowed_file(safe_name):
            return jsonify({"error": "Upload an image file such as PNG, JPG, GIF, or WebP."}), 400

        image_filename = f"{uuid.uuid4().hex}{Path(safe_name).suffix.lower()}"
        drawing.save(UPLOADS_DIR / image_filename)

    connection = get_connection()
    cursor = connection.execute(
        """
        INSERT INTO architectural_patterns (title, summary, author_name, image_filename)
        VALUES (?, ?, ?, ?)
        """,
        (title, summary, author_name, image_filename),
    )
    connection.commit()

    new_row = connection.execute(
        "SELECT * FROM architectural_patterns WHERE id = ?",
        (cursor.lastrowid,),
    ).fetchone()
    return jsonify(pattern_to_dict(new_row, [])), 201


@app.route("/api/patterns/<int:pattern_id>/comments", methods=["POST"])
def create_comment(pattern_id: int):
    get_pattern_or_404(pattern_id)
    payload = request.get_json(silent=True) or {}

    body = (payload.get("body") or "").strip()
    author_name = (payload.get("authorName") or "Anonymous").strip() or "Anonymous"

    if not body:
        return jsonify({"error": "Add a comment before posting."}), 400

    connection = get_connection()
    cursor = connection.execute(
        """
        INSERT INTO pattern_comments (pattern_id, author_name, body)
        VALUES (?, ?, ?)
        """,
        (pattern_id, author_name, body),
    )
    connection.commit()

    comment = connection.execute(
        "SELECT * FROM pattern_comments WHERE id = ?",
        (cursor.lastrowid,),
    ).fetchone()
    return (
        jsonify(
            {
                "id": comment["id"],
                "pattern_id": comment["pattern_id"],
                "author_name": comment["author_name"],
                "body": comment["body"],
                "created_at": comment["created_at"],
            }
        ),
        201,
    )


@app.route("/api/patterns/<int:pattern_id>/vote", methods=["POST"])
def vote_for_pattern(pattern_id: int):
    get_pattern_or_404(pattern_id)
    connection = get_connection()
    connection.execute(
        "UPDATE architectural_patterns SET votes = votes + 1 WHERE id = ?",
        (pattern_id,),
    )
    connection.commit()
    updated = connection.execute(
        "SELECT votes FROM architectural_patterns WHERE id = ?",
        (pattern_id,),
    ).fetchone()
    return jsonify({"pattern_id": pattern_id, "votes": updated["votes"]})


@app.route("/uploads/<path:filename>")
def uploaded_file(filename: str):
    return send_from_directory(UPLOADS_DIR, filename)


@app.route("/")
def home():
    return render_template(
        "home.html",
        active_page="home",
        page_title="HelperHub | Internal expertise and peer help",
        page_description="Find the right internal expert, share reusable patterns, and keep AI-ready expertise records up to date.",
        search_placeholder="Search requests, experts, patterns, and AI cards",
    )


@app.route("/help-requests")
def help_requests():
    return render_template(
        "help_requests.html",
        active_page="help",
        page_title="Help requests | HelperHub",
        page_description="Create a help request and let the right helper respond with advice, a Teams chat, or a call.",
        search_placeholder="Search help requests by problem, category, or helper response",
    )


@app.route("/knowledge-directory")
def knowledge_directory():
    return render_template(
        "knowledge_directory.html",
        active_page="experts",
        page_title="Find an expert | HelperHub",
        page_description="Maintain a discoverable expertise profile and connect people through direct Teams hand-offs.",
        search_placeholder="Search experts by skill, role, platform, or availability",
    )


@app.route("/my-profile")
def my_profile():
    return render_template(
        "my_profile.html",
        active_page="profile",
        page_title="My profile | HelperHub",
        page_description="Update your knowledge-sharing profile so people can find and contact you more easily.",
        search_placeholder="Search profile sections or settings",
    )


@app.route("/design-patterns")
def design_patterns():
    return render_template(
        "design_patterns.html",
        active_page="patterns",
        page_title="Design patterns | HelperHub",
        page_description="Capture reusable architecture ideas with diagrams, comments, and voting.",
        search_placeholder="Search patterns by topic, author, or discussion",
    )


@app.route("/ai-cards")
def ai_cards():
    return render_template(
        "ai_cards.html",
        active_page="ai-cards",
        page_title="Add a profile for AI Bot | HelperHub",
        page_description="Keep structured expertise cards ready for a future AI matching assistant.",
        search_placeholder="Search AI cards by role, skill, expertise, or availability",
    )


@app.route("/index.html")
def root_index_alias():
    return redirect(url_for("home"))


@app.route("/<path:path>")
def static_proxy(path: str):
    if path.startswith("api/") or path.startswith("uploads/"):
        abort(404)

    candidate = BASE_DIR / path
    if candidate.is_file():
        return send_from_directory(BASE_DIR, path)

    abort(404)


with app.app_context():
    init_db()


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=4173, debug=True)
