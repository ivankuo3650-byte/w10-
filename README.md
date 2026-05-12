# Aevor Handoff Bundle

## Project Overview
Aevor is a high-tech landing page and dashboard for a "Multi-Agent Synthesis" service. The frontend is built with a refined, luxury-minimalist aesthetic using pure HTML/CSS and some interactive JS.

## Instructions for Gemini CLI
This project is being handed off to you for **backend implementation only**.

### Mandatory Rules
1. **Research First**: Read the entire folder structure and `index.html` to understand the current frontend logic.
2. **Backend Only**: Implement a local backend to store form submissions.
   - Use a local JSON file or SQLite for storage.
   - **Do NOT** use external databases (Firebase, Supabase, etc.).
3. **Surgical Frontend Edits**:
   - Only add `onSubmit` handlers, state management (if using a framework, though this is vanilla HTML), and `fetch` calls to the form component in `index.html`.
   - Connect these to your new backend API.
4. **Preserve Visuals**:
   - **Do NOT** modify any markup, styles, layout, or class names.
   - Keep all existing animations, colors, and the "Neural Handshake" success sequence.
5. **Localhost Execution**:
   - Ensure the project can be run locally (e.g., via a Node.js/Express server or a Python server).
   - The user must be able to fill out the form in the browser and see the data persisted in the backend.

### Project Files
- `index.html`: The main entry point and frontend code.
- `brand-spec.md`: Brand guidelines and color tokens.
- `aevor-launch-dashboard.html`: Backup/versioned frontend.
