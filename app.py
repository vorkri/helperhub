from __future__ import annotations

import re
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
ALLOWED_EXTENSIONS = {".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg"}
DEFAULT_BROWSE_PATTERNS = [
    {
        "title": "Automate document classification in Azure",
        "summary": "Use Azure Functions durable orchestration to classify mixed document files, store metadata, and index content for grounded chat and retrieval.",
        "author_name": "Azure Architecture Center",
        "team_name": "AI & Data Platform Team",
        "category": "Architecture",
        "products": "Azure Functions, Azure AI Search, Azure AI Document Intelligence, Azure Cosmos DB",
        "source_url": "https://learn.microsoft.com/en-us/azure/architecture/ai-ml/architecture/automate-document-classification-durable-functions",
        "votes": 64,
    },
    {
        "title": "Queue-Based Load Leveling pattern",
        "summary": "Use a queue as a buffer between producers and services to smooth traffic spikes, protect downstream systems, and improve resiliency.",
        "author_name": "Azure Architecture Center",
        "team_name": "Integration Guild",
        "category": "Design pattern",
        "products": "Azure Service Bus, Azure Functions",
        "source_url": "https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling",
        "votes": 49,
    },
    {
        "title": "Retry pattern",
        "summary": "Handle transient failures by retrying failed operations with controlled backoff to improve stability when calling remote services.",
        "author_name": "Azure Architecture Center",
        "team_name": "Reliability Engineering Team",
        "category": "Design pattern",
        "products": "Azure, App Service, Azure SQL Database",
        "source_url": "https://learn.microsoft.com/en-us/azure/architecture/patterns/retry",
        "votes": 53,
    },
    {
        "title": "Circuit Breaker pattern",
        "summary": "Temporarily stop calls to a failing dependency after failures pass a threshold, then probe recovery before fully reopening traffic.",
        "author_name": "Azure Architecture Center",
        "team_name": "Platform Resilience Team",
        "category": "Design pattern",
        "products": "Azure, Azure Monitor, Azure Service Bus",
        "source_url": "https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker",
        "votes": 58,
    },
    {
        "title": "Basic web application (App Service reference architecture)",
        "summary": "Deploy a foundational web workload on App Service with Entra authentication, managed platform operations, and Azure SQL as the data layer.",
        "author_name": "Azure Architecture Center",
        "team_name": "Web Platform Team",
        "category": "Reference architecture",
        "products": "Azure App Service, Microsoft Entra ID, Azure SQL Database, Azure Monitor",
        "source_url": "https://learn.microsoft.com/en-us/azure/architecture/web-apps/app-service/architectures/basic-web-app",
        "votes": 44,
    },
]

DEFAULT_HELPER_BOT_CONTACTS = [
    {
        "name": "Sofia Andersson",
        "role": "Cloud platform lead",
        "team": "Cloud Platform Team",
        "primary_skill": "Azure landing zones, governance, subscriptions",
        "additional_expertise": "Terraform, policy exemptions, networking",
        "contact": "sofia.andersson@contoso.com",
    },
    {
        "name": "Marcus Berg",
        "role": "Identity engineer",
        "team": "Identity & Access Team",
        "primary_skill": "Entra ID, conditional access, role administration",
        "additional_expertise": "Hybrid identity and on-prem AD sync",
        "contact": "marcus.berg@contoso.com",
    },
    {
        "name": "Nina Karlsson",
        "role": "Data platform specialist",
        "team": "Data Engineering Team",
        "primary_skill": "SQL performance, production data access, data governance",
        "additional_expertise": "Azure SQL, Synapse, incident triage",
        "contact": "nina.karlsson@contoso.com",
    },
    {
        "name": "Liam Chen",
        "role": "Integration architect",
        "team": "Integration Guild",
        "primary_skill": "API gateway, event patterns, service contracts",
        "additional_expertise": "F5, network integration, incident response",
        "contact": "liam.chen@contoso.com",
    },
]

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
    def ensure_column_exists(connection: sqlite3.Connection, table: str, column: str, definition: str) -> None:
        columns = {
            row["name"]
            for row in connection.execute(f"PRAGMA table_info({table})").fetchall()
        }
        if column not in columns:
            connection.execute(f"ALTER TABLE {table} ADD COLUMN {column} {definition}")

    def normalize_products(raw_value: str | None) -> str:
        if not raw_value:
            return ""
        parts = [item.strip() for item in raw_value.split(",")]
        unique = []
        seen: set[str] = set()
        for part in parts:
            if not part:
                continue
            lowered = part.lower()
            if lowered in seen:
                continue
            seen.add(lowered)
            unique.append(part)
        return ", ".join(unique)

    def seed_default_browse_patterns(connection: sqlite3.Connection) -> None:
        curated_count = connection.execute(
            "SELECT COUNT(*) FROM architectural_patterns WHERE source = 'azure-browse'"
        ).fetchone()[0]
        if curated_count >= len(DEFAULT_BROWSE_PATTERNS):
            return

        connection.execute("DELETE FROM pattern_comments")
        connection.execute("DELETE FROM architectural_patterns")

        for item in DEFAULT_BROWSE_PATTERNS:
            connection.execute(
                """
                INSERT INTO architectural_patterns (
                    title,
                    summary,
                    author_name,
                    team_name,
                    category,
                    products,
                    tag,
                    source,
                    source_url,
                    votes
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    item["title"],
                    item["summary"],
                    item["author_name"],
                    item["team_name"],
                    item["category"],
                    normalize_products(item["products"]),
                    item["category"],
                    "azure-browse",
                    item["source_url"],
                    item["votes"],
                ),
            )

    UPLOADS_DIR.mkdir(exist_ok=True)
    connection = sqlite3.connect(DATABASE_PATH)
    connection.execute("PRAGMA foreign_keys = ON")
    connection.row_factory = sqlite3.Row
    connection.executescript(
        """
        CREATE TABLE IF NOT EXISTS architectural_patterns (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            summary TEXT NOT NULL,
            author_name TEXT NOT NULL DEFAULT 'Anonymous',
            team_name TEXT NOT NULL DEFAULT 'Unknown team',
            category TEXT NOT NULL DEFAULT 'Architecture',
            products TEXT NOT NULL DEFAULT '',
            tag TEXT NOT NULL DEFAULT 'Community',
            source TEXT NOT NULL DEFAULT 'custom',
            source_url TEXT,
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
    ensure_column_exists(connection, "architectural_patterns", "team_name", "TEXT NOT NULL DEFAULT 'Unknown team'")
    ensure_column_exists(connection, "architectural_patterns", "category", "TEXT NOT NULL DEFAULT 'Architecture'")
    ensure_column_exists(connection, "architectural_patterns", "products", "TEXT NOT NULL DEFAULT ''")
    ensure_column_exists(connection, "architectural_patterns", "source", "TEXT NOT NULL DEFAULT 'custom'")
    ensure_column_exists(connection, "architectural_patterns", "source_url", "TEXT")

    pattern_count = connection.execute(
        "SELECT COUNT(*) FROM architectural_patterns"
    ).fetchone()[0]
    if pattern_count == 0:
        connection.execute(
            """
            INSERT INTO architectural_patterns (title, summary, author_name, team_name, category, products, tag, source, source_url, votes)
            VALUES
                (?, ?, ?, ?, ?, ?, ?, ?, ?, ?),
                (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                "Modular monolith for internal platforms",
                "Keep help requests, profiles, design patterns, and reputation in one deployable application while preserving clear internal domain boundaries.",
                "Platform guild",
                "Core Platform Team",
                "Architecture",
                normalize_products("Azure App Service, Entra ID, SQLite"),
                "Platform",
                "legacy",
                "",
                32,
                "Teams-first contact pattern",
                "Start with Teams chat deep links for rapid helper hand-off, then layer richer collaboration features after the core matching workflow is stable.",
                "Collaboration guild",
                "Employee Experience Team",
                "Integration",
                normalize_products("Microsoft Teams, Microsoft Graph"),
                "Integration",
                "legacy",
                "",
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

    seed_default_browse_patterns(connection)
    connection.commit()
    connection.close()


def allowed_file(filename: str) -> bool:
    return Path(filename).suffix.lower() in ALLOWED_EXTENSIONS


def pattern_to_dict(row: sqlite3.Row, comments: list[dict]) -> dict:
    image_filename = row["image_filename"]
    products = [
        item.strip()
        for item in str(row["products"] or "").split(",")
        if item.strip()
    ]
    return {
        "id": row["id"],
        "title": row["title"],
        "summary": row["summary"],
        "author_name": row["author_name"],
        "team_name": row["team_name"],
        "category": row["category"],
        "products": products,
        "tag": row["tag"],
        "source": row["source"],
        "source_url": row["source_url"],
        "likes": row["votes"],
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


def _tokenize(value: str) -> set[str]:
    return {token for token in re.findall(r"[a-z0-9\+\-#\.]+", value.lower()) if len(token) > 1}


def _normalize_helpers(raw_cards: list[dict]) -> list[dict[str, str]]:
    merged: dict[str, dict[str, str]] = {}

    for item in raw_cards:
        name = str(item.get("name") or "").strip()
        if not name:
            continue

        contact = str(item.get("contact") or "").strip()
        key = contact.lower() if contact else name.lower()
        existing = merged.get(key, {})

        primary_skill = ", ".join(
            part for part in [existing.get("primary_skill", ""), str(item.get("primarySkill") or "").strip()] if part
        )
        additional_expertise = ", ".join(
            part
            for part in [
                existing.get("additional_expertise", ""),
                str(item.get("additionalExpertise") or "").strip(),
            ]
            if part
        )

        merged[key] = {
            "name": name,
            "role": str(item.get("role") or existing.get("role") or "Knowledge contributor").strip(),
            "team": str(item.get("team") or existing.get("team") or item.get("source") or "Internal team").strip(),
            "primary_skill": primary_skill.strip(", "),
            "additional_expertise": additional_expertise.strip(", "),
            "contact": contact or existing.get("contact", ""),
        }

    if not merged:
        return [contact.copy() for contact in DEFAULT_HELPER_BOT_CONTACTS]
    return list(merged.values())


def _infer_chat_kind(message: str) -> str:
    lowered = message.lower()
    if any(keyword in lowered for keyword in ("who", "help", "owner", "supports", "expert", "contact")):
        return "expert-match"
    if any(keyword in lowered for keyword in ("approve", "request", "process", "how", "steps")):
        return "process-guidance"
    if any(keyword in lowered for keyword in ("pattern", "architecture", "design", "diagram")):
        return "architecture-guidance"
    return "general-support"


def _score_helpers(message: str, helpers: list[dict[str, str]]) -> list[dict]:
    message_tokens = _tokenize(message)
    ranked: list[tuple[int, dict[str, str]]] = []

    for helper in helpers:
        searchable = " ".join(
            [
                helper.get("name", ""),
                helper.get("role", ""),
                helper.get("team", ""),
                helper.get("primary_skill", ""),
                helper.get("additional_expertise", ""),
            ]
        )
        helper_tokens = _tokenize(searchable)
        overlap = len(message_tokens.intersection(helper_tokens))
        name_boost = 2 if helper.get("name", "").split(" ")[0].lower() in message.lower() else 0
        ranked.append((overlap + name_boost, helper))

    ranked.sort(key=lambda item: item[0], reverse=True)

    top_matches = [
        {
            "name": helper["name"],
            "role": helper.get("role", "Knowledge contributor"),
            "team": helper.get("team", "Internal team"),
            "contact": helper.get("contact", ""),
            "score": score,
            "primary_skill": helper.get("primary_skill", ""),
        }
        for score, helper in ranked[:3]
        if score > 0
    ]

    if top_matches:
        return top_matches

    # No relevant match found; provide fallback contacts.
    return [
        {
            "name": helper["name"],
            "role": helper.get("role", "Knowledge contributor"),
            "team": helper.get("team", "Internal team"),
            "contact": helper.get("contact", ""),
            "score": 0,
            "primary_skill": helper.get("primary_skill", ""),
        }
        for helper in helpers[:2]
    ]


def _build_chat_response(message: str, helpers: list[dict[str, str]], context: dict) -> dict:
    kind = _infer_chat_kind(message)
    contacts = _score_helpers(message, helpers)

    suggested_actions = [
        "Open a Teams chat with the best match and include your request context",
        "Add urgency, environment, and expected outcome in the first message",
        "If no response in 30 minutes, ask a second helper from the same team",
    ]
    if kind == "architecture-guidance":
        suggested_actions = [
            "Share your current architecture drawing and constraints",
            "Ask for a reusable pattern from the Design patterns page",
            "Capture the agreed pattern in a short summary after the discussion",
        ]
    elif kind == "process-guidance":
        suggested_actions = [
            "Confirm policy owner and required approvers first",
            "Collect ticket ID, subscription, and business impact details",
            "Document final decision in the originating request thread",
        ]

    related_topics = sorted(
        {
            topic
            for helper in contacts
            for topic in helper.get("primary_skill", "").split(",")
            if topic.strip()
        }
    )[:5]

    top_contact_names = ", ".join(helper["name"] for helper in contacts[:2])
    confidence = 0.85 if contacts and contacts[0]["score"] > 1 else 0.64
    if kind == "general-support":
        confidence -= 0.1

    previous_turns = int(context.get("turn_count", 0))
    follow_up_mode = previous_turns > 0
    message_text = (
        f"Top matches for your request are {top_contact_names}. I picked them based on role and skill overlap."
        if contacts
        else "I could not find a direct skill match yet. Start with the cloud platform and identity leads."
    )
    if follow_up_mode:
        message_text += " I also considered your previous conversation context."

    return {
        "kind": kind,
        "message": message_text,
        "confidence": max(0.1, min(0.99, confidence)),
        "contacts": contacts,
        "actions": suggested_actions,
        "evidence": [
            "Matched against skill, role, and team fields from AI cards and expert profiles",
            "Ranked by term overlap with your question",
        ],
        "related_topics": related_topics,
        "suggestions": [
            "Who can review this before production?",
            "Who is available this afternoon?",
            "What should I include in my first Teams message?",
        ],
        "context": {
            "last_kind": kind,
            "turn_count": previous_turns + 1,
            "last_topics": related_topics,
        },
    }


@app.route("/api/chat", methods=["POST"])
def helper_bot_chat():
    payload = request.get_json(silent=True) or {}
    message = str(payload.get("message") or "").strip()
    if not message:
        return jsonify({"error": "A message is required."}), 400

    context = payload.get("context")
    context_data = context if isinstance(context, dict) else {}

    raw_cards = payload.get("helper_cards") or []
    if not isinstance(raw_cards, list):
        raw_cards = []
    helpers = _normalize_helpers(raw_cards)

    response_payload = _build_chat_response(message, helpers, context_data)
    return jsonify(response_payload)


@app.route("/api/patterns", methods=["GET"])
def list_patterns():
    connection = get_connection()
    sort = (request.args.get("sort") or "date").strip().lower()
    order_clause = "votes DESC, datetime(created_at) DESC, id DESC" if sort == "likes" else "datetime(created_at) DESC, id DESC"
    pattern_rows = connection.execute(
        f"""
        SELECT *
        FROM architectural_patterns
        ORDER BY {order_clause}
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
    team_name = (request.form.get("teamName") or "Unknown team").strip() or "Unknown team"
    category = (request.form.get("category") or "Architecture").strip() or "Architecture"
    products = ", ".join(
        [
            item.strip()
            for item in (request.form.get("products") or "").split(",")
            if item.strip()
        ]
    )
    source_url = (request.form.get("sourceUrl") or "").strip()
    drawing = request.files.get("drawing")

    if not title:
        return jsonify({"error": "A pattern title is required."}), 400
    if not summary:
        return jsonify({"error": "A short explanation is required."}), 400

    image_filename: str | None = None
    if drawing and drawing.filename:
        safe_name = secure_filename(drawing.filename)
        if not allowed_file(safe_name):
            return jsonify({"error": "Upload an image file such as PNG, JPG, GIF, WebP, or SVG."}), 400

        image_filename = f"{uuid.uuid4().hex}{Path(safe_name).suffix.lower()}"
        drawing.save(UPLOADS_DIR / image_filename)

    connection = get_connection()
    cursor = connection.execute(
        """
        INSERT INTO architectural_patterns (title, summary, author_name, team_name, category, products, source, source_url, image_filename)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        """,
        (title, summary, author_name, team_name, category, products, "custom", source_url, image_filename),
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
    return jsonify({"pattern_id": pattern_id, "likes": updated["votes"], "votes": updated["votes"]})


@app.route("/api/patterns/<int:pattern_id>", methods=["PATCH"])
def update_pattern(pattern_id: int):
    pattern = get_pattern_or_404(pattern_id)
    payload = request.get_json(silent=True) or {}

    title = (payload.get("title") or "").strip()
    summary = (payload.get("summary") or "").strip()
    team_name = (payload.get("teamName") or "").strip() or "Unknown team"
    category = (payload.get("category") or "").strip() or "Architecture"
    products = ", ".join(
        [item.strip() for item in str(payload.get("products") or "").split(",") if item.strip()]
    )

    if not title:
        return jsonify({"error": "A pattern title is required."}), 400
    if not summary:
        return jsonify({"error": "A short explanation is required."}), 400

    connection = get_connection()
    connection.execute(
        """
        UPDATE architectural_patterns
        SET title = ?, summary = ?, team_name = ?, category = ?, products = ?
        WHERE id = ?
        """,
        (title, summary, team_name, category, products, pattern_id),
    )
    connection.commit()

    updated = connection.execute(
        "SELECT * FROM architectural_patterns WHERE id = ?",
        (pattern_id,),
    ).fetchone()
    comments = connection.execute(
        """
        SELECT id, author_name, body, created_at
        FROM pattern_comments
        WHERE pattern_id = ?
        ORDER BY datetime(created_at) ASC, id ASC
        """,
        (pattern_id,),
    ).fetchall()

    return jsonify(
        pattern_to_dict(
            updated,
            [
                {
                    "id": row["id"],
                    "author_name": row["author_name"],
                    "body": row["body"],
                    "created_at": row["created_at"],
                }
                for row in comments
            ],
        )
    )


@app.route("/api/patterns/<int:pattern_id>", methods=["DELETE"])
def delete_pattern(pattern_id: int):
    pattern = get_pattern_or_404(pattern_id)
    if pattern["source"] == "azure-browse":
        return jsonify({"error": "Curated browse patterns cannot be removed."}), 400

    image_filename = pattern["image_filename"]
    connection = get_connection()
    connection.execute(
        "DELETE FROM architectural_patterns WHERE id = ?",
        (pattern_id,),
    )
    connection.commit()

    if image_filename:
        image_path = UPLOADS_DIR / image_filename
        if image_path.exists():
            image_path.unlink(missing_ok=True)

    return jsonify({"deleted": True, "pattern_id": pattern_id})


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
    )


@app.route("/help-requests")
def help_requests():
    return render_template(
        "help_requests.html",
        active_page="help",
        page_title="Help requests | HelperHub",
        page_description="Create a help request and let the right helper respond with advice, a Teams chat, or a call.",
    )


@app.route("/knowledge-directory")
def knowledge_directory():
    return render_template(
        "knowledge_directory.html",
        active_page="experts",
        page_title="Find an expert | HelperHub",
        page_description="Maintain a discoverable expertise profile and connect people through direct Teams hand-offs.",
    )


@app.route("/my-profile")
def my_profile():
    return redirect(url_for("my_expert_profile"))


@app.route("/my-expert-profile")
def my_expert_profile():
    return render_template(
        "my_expert_profile.html",
        active_page="my-expert-profile",
        page_title="My expert profile | HelperHub",
        page_description="Update or remove your expert profile so colleagues can find and contact you quickly.",
    )


@app.route("/my-requests")
def my_requests():
    return render_template(
        "my_requests.html",
        active_page="my-requests",
        page_title="My requests | HelperHub",
        page_description="View and manage only the help requests you created.",
    )


@app.route("/my-design-patterns")
def my_design_patterns():
    return render_template(
        "my_design_patterns.html",
        active_page="my-design-patterns",
        page_title="My design patterns | HelperHub",
        page_description="View, edit, and remove the design patterns you published.",
    )


@app.route("/design-patterns")
def design_patterns():
    return render_template(
        "design_patterns.html",
        active_page="patterns",
        page_title="Design patterns | HelperHub",
        page_description="Capture reusable architecture ideas with diagrams, comments, and voting.",
    )


@app.route("/ai-cards")
def ai_cards():
    return render_template(
        "ai_cards.html",
        active_page="ai-cards",
        page_title="Add a profile for AI Bot | HelperHub",
        page_description="Helper Bot can match people by role, skills, workday availability, Azure DevOps user stories, and Confluence knowledge.",
    )


@app.route("/simulate-entra-sso")
def simulate_entra_sso():
    return render_template(
        "simulate_entra_sso.html",
        active_page="simulate-sso",
        page_title="Simulate Entra ID sign-in | HelperHub",
        page_description="Run a first-time Entra ID sign-in simulation, then continue to the knowledge sharing survey.",
    )


@app.route("/knowledge-survey")
def knowledge_survey():
    return render_template(
        "knowledge_survey.html",
        active_page="knowledge-survey",
        page_title="Share your knowledge survey | HelperHub",
        page_description="Decide whether to be listed under Find an expert and share your skills, tools, and availability.",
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
