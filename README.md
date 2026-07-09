# Internship Task 2 — Templating + Gulp Build

This project recreates the Task 1 deliverable using:
- Templating Engine: **Nunjucks**
- Bundler / Task Runner: **Gulp**

## Project structure
- `src/templates/` — Nunjucks templates
- `src/assets/` — CSS and JS source files
- `dist/` — compiled HTML output

> All editable source files live under `src/`; root-level HTML files have been removed and only the generated output is kept in `dist/`.

## Installation
1. Open the project folder in VS Code.
2. Run:

```bash
npm install
```

## Build
To compile the templates and copy assets into `dist/`:

```bash
npm run build
```

## Development
To rebuild automatically when source files change:

```bash
npm run watch
```

## Preview
Open `dist/index.html` in a browser to view the final site.

## Notes
- The rendered output is visually identical to the original Task 1 pages.
- The contact form is handled with a small client-side script in `src/assets/js/contact.js`.
