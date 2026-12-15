# CRESCENDO
**Audi · Senti · Scribe** — *A Stark Monochrome Music Criticism Journal & Editorial Archive*

---

## About the Project

**Crescendo** is a self-contained, single-page music criticism journal inspired by classic print layouts and minimal-dependency web architecture. Built without a traditional database or backend server, it pairs a stark black-and-white editorial interface with persistent music streaming and a dual-mode publishing engine.

### Key Features
* **Editorial Formats:** Supports structured **Reviews** (with Single/EP/LP/Double Album disc breakdowns and scores), **Editorials** (pull-quotes and essential tracklists), and **Biographies** (active years, personnel lists, and essential tracks).
* **Persistent Audio Bar:** Streams trending tracks directly via the **Audius Discovery API** in a fixed top bar that keeps playing seamlessly across route changes.
* **Archive & Instant Search:** Real-time filtering by category, publication year, sort order, and keyboard shortcuts (`/` to search, `Esc` to close).
* **Serverless Dual-Mode Publishing:**
  * **Local Development:** Writes directly to `public/articles.json` via a custom Vite dev-server middleware (`/api/articles`).
  * **Production (GitHub Pages):** Authenticates the site owner via a Fine-Grained GitHub Personal Access Token stored locally in `localStorage`, committing updates directly to `public/articles.json` via the GitHub REST API and triggering automated rebuilds through GitHub Actions.
* **Monochrome Aesthetics & Seasonal Mode:** High-contrast light/dark theme toggle, reading progress indicator, and toggleable monochrome winter decorations.

---

## Tech Stack

* **Frontend:** React 18, Vite, Vanilla CSS (Custom Properties & Monochrome Editorial Grid)
* **Audio Streaming:** Audius Discovery REST API
* **Data Layer:** Single flat JSON store (`public/articles.json`) + `localStorage` for drafts, theme state, and owner PAT
* **CI/CD & Hosting:** GitHub Actions → GitHub Pages

---
