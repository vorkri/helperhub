# HelperHub Prototype

Interactive prototype for an internal knowledge-sharing and peer-help platform.

## What is included

- Entra-aware internal app concept landing page
- Help request workflow area
- Knowledge-sharing / expert directory
- Reputation leaderboard
- Teams deep links from requests and expert cards
- Architectural design patterns area
- Local SQLite-backed storage for architectural patterns and comments
- Image upload support for architectural drawings
- AI chatbot card area
- LocalStorage-backed help requests, expert profiles, AI cards, and activity feed
- Separate feature pages for overview, help requests, knowledge directory, design patterns, and AI cards
- Shared search shell and If-inspired routed navigation
- Knowledge directory filters, skill chips, and trust-guidance panels aligned to the attached design brief

## Design basis

The prototype layout and interaction choices were shaped from the **If Design System** documentation exposed through the Zeroheight MCP server, including:

- Layout and spacing guidance
- Button and card usage
- Search field behavior
- Text input and textarea labeling
- Avatar usage
- If icon pack for the brand mark, feature shortcuts, search, Teams, and reputation actions
- Breadcrumbs and routed navigation
- Accessibility checklist items

## Run locally

```powershell
python -m pip install -r requirements.txt
python app.py
```

Then open:

```text
http://localhost:4173
```

## Main routes

- `/` - overview and activity snapshot
- `/help-requests` - help request intake and helper responses
- `/help-requests` also includes a hidden request composer plus open/closed Q&A tabs with accepted-answer flows
- `/knowledge-directory` - expertise directory, ratings, and Teams links
- `/knowledge-directory` also includes a Helper Bot shortcut
- `/my-profile` - personal knowledge profile editing from the avatar menu
- `/design-patterns` - persisted architecture patterns, votes, comments, and uploads
- `/ai-cards` - AI-ready expertise cards

### Local storage

- `helperhub.db` stores architectural patterns, votes, and comments.
- `uploads/` stores diagram images that are attached to patterns.
- The app seeds two starter patterns the first time the database is created.

## Files

- `templates/` - Flask/Jinja page templates for each feature area
- `styles.css` - shared If-inspired routed styling
- `app.js` - page-safe client rendering, LocalStorage flows, and API-backed pattern interactions
- `app.py` - Flask server, routed pages, and SQLite-backed API
- `requirements.txt` - Python dependencies
