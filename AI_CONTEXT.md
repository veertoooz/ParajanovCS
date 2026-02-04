# AI context — ParajanovCS

This document helps AI agents quickly understand the project: what it is, how it is structured, and how to extend it without breaking changes.

---

## 1. Project identity

**ParajanovCS** is a component system — UI components (buttons, cards, modals, etc.) using **ThamanyanLS** (sizes) and **SaryanTS** (colors).

- **CSS-only.** No JavaScript for components; uses `:target`, `:focus-within`, `:has()`, checkbox for modals, dropdowns, drawers.
- **Token-driven.** All sizing from `--ls-*` (ThamanyanLS), all colors from SaryanTS semantic vars. Fallbacks when deps not loaded.
- **Ecosystem:** ThamanyanLS · SaryanTS · ParajanovCS · Dodo. Dodo provides a popup editor for theme variables (5 clicks).

---

## 2. Repo structure

| Path | Role |
|------|------|
| `src/parajanovcs.css` | Main entry; imports base and all component CSS from grouped folders. |
| `src/base/_base.css` | Shadow tokens, box-sizing, typography base. |
| `src/components/forms/` | Button, input, checkbox, radio, select, textarea, label, fieldset, file-input, toggle. |
| `src/components/layout/` | Card, divider, list, table. |
| `src/components/feedback/` | Alert, badge, progress, spinner, skeleton, toast. |
| `src/components/overlay/` | Modal, dropdown, tooltip, drawer. |
| `src/components/navigation/` | Breadcrumb, menu, navbar, pagination. |
| `src/components/misc/` | Avatar, kbd, link, range, hero. |
| `src/entry.js` | Vite entry; imports parajanovcs.css only. |
| `vite.config.js` | Library build only: main (entry.js). Output: dist/parajanovcs.min.css. |
| `dist/parajanovcs.min.css` | Published CSS bundle. |
| `examples/` | Demo pages: index.html, dashboard.html, demo-entry.js, dashboard.css. |
| `docs/` | Documentation: components.md, token-contract.md. |

**Build:** `npm run build` — produces only `dist/parajanovcs.min.css`.  
**Dev:** `npm run dev` — serves examples at localhost:5173 (root: examples/).  
**Preview:** `npm run preview` — build and preview examples.

---

## 3. Token contract

**From ThamanyanLS:** `--ls-space`, `--ls-gap`, `--ls-padding`, `--ls-radius`, `--ls-text`, `--ls-border`. Use with fallback: `var(--ls-padding, 0.5rem 1rem)`.

**From SaryanTS:** `--bg`, `--bg-light`, `--bg-dark`, `--text`, `--text-muted`, `--primary`, `--secondary`, `--danger`, `--warning`, `--success`, `--info`, `--border`, `--border-muted`, `--highlight`, `--glass-bg`, `--glass-border`.

**ParajanovCS defines:** `--shadow-sm`, `--shadow`, `--shadow-md`, `--shadow-lg` (theme-aware via `--shadow-color` when available).

---

## 4. Dodo integration

Load ThamanyanLS, SaryanTS, ParajanovCS, then optionally Dodo. Five consecutive clicks anywhere open the theme editor (hue, chroma, light/dark, layout vars).

---

## 5. How to add components

1. Create `src/components/<group>/_component-name.css` with token-based styles (group: forms, layout, feedback, overlay, navigation, misc).
2. Add `@import "./components/<group>/_component-name.css";` to `src/parajanovcs.css`.
3. Add the component to `_base.css` box-sizing list if it has layout.
4. Update `docs/components.md` and README Components table.
5. Add demo usage to `examples/index.html` or `examples/dashboard.html`.

---

## 6. What NOT to do

- Do not add custom spacing or color scales; use only ThamanyanLS and SaryanTS tokens.
- Do not add JavaScript for component behavior; keep CSS-only (checkbox, :target, :focus-within, :has).
- Do not remove or rename existing component classes without a major version.

---

## 7. Files to read first

1. `AI_CONTEXT.md` (this file)
2. `src/parajanovcs.css` and `src/components/forms/_button.css`
3. `README.md`
