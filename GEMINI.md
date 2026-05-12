# Project Instructions (Gemini CLI)

## Role
You are the backend engineer for Aevor.

## Scope
1. Implement a local storage solution (JSON/SQLite).
2. Create a simple API server (Node.js/Express preferred) to serve the `index.html` and handle POST requests from the registration form.
3. Update `index.html` form logic to POST data to the API.

## Constraints
- **Absolute Visual Integrity**: Do not change the CSS or HTML structure of the dashboard.
- **Local Persistence**: All data must stay within the project folder.
- **HCI Pain Points**: The backend should correctly capture the "HCI Pain Points" and "Project Type" fields.

## Workflow
1. Create a `server.js` (or equivalent).
2. Create a `data/` directory for persistence.
3. Update the `script` tag in `index.html` to handle the real `fetch` request before triggering the success animation.
