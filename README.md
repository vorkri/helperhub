# HelperHub Prototype

Interactive prototype for an internal knowledge-sharing and peer-help platform.

## What is included

- Entra-aware internal app concept landing page
- Help request workflow area
- Knowledge-sharing / expert directory
- Reputation leaderboard
- Teams deep links from requests and expert cards
- Architectural design patterns browse area (Azure Architecture style inspired)
- Local SQLite-backed storage for architectural patterns, likes, comments, and metadata
- Image upload support for architectural drawings (PNG, JPG, GIF, WebP, SVG)
- AI chatbot card area
- LocalStorage-backed help requests, expert profiles, AI cards, and activity feed
- First-time Entra SSO simulation and a knowledge-sharing survey that can enroll users into the expert directory
- Separate feature pages for overview, help requests, knowledge directory, design patterns, and AI cards
- If-inspired routed navigation with page-level search on feature pages
- Knowledge directory filters, keyword skill search, one-star-per-user logic, and per-expert good feedback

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
- Helper Bot is available in the main navigation menu
- `/my-expert-profile` - personal knowledge profile editing from the profile menu
- `/my-requests` - personal request management (edit/delete your own requests)
- `/my-design-patterns` - personal design-pattern management (edit/delete your own patterns)
- `/design-patterns` - persisted architecture patterns with filter and product buttons, sorting (likes/date), comments/Q&A, and uploads
- `/ai-cards` - Helper Bot assistant experience
- `/simulate-entra-sso` - first-time Entra sign-in simulation
- `/knowledge-survey` - onboarding survey for expert-directory enrollment

### Local storage

- `helperhub.db` stores architectural patterns (team/category/products), likes, and comments.
- `uploads/` stores diagram images that are attached to patterns.
- The app seeds two starter patterns the first time the database is created.

## Files

- `templates/` - Flask/Jinja page templates for each feature area
- `styles.css` - shared If-inspired routed styling
- `app.js` - page-safe client rendering, LocalStorage flows, and API-backed pattern interactions
- `app.py` - Flask server, routed pages, and SQLite-backed API
- `requirements.txt` - Python dependencies
