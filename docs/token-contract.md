# Token contract: ThamanyanLS · SaryanTS · ParajanovCS

ParajanovCS consumes **only** these variables. No custom spacing/color tokens in ParajanovCS.

---

## ThamanyanLS (Layout System) — depth-based sizes

ThamanyanLS sets **depth context** via classes `.ls-d0` … `.ls-d5` (max depth 5). Each class defines one variable per kind at that depth; values scale from `:root` (`--ls-base`, `--ls-scale`, etc.).

### Token names (per depth)

| Token | Description |
|-------|-------------|
| `--ls-space` | Base spacing unit (padding, gap) |
| `--ls-gap` | Gap between items |
| `--ls-padding` | Typical container padding |
| `--ls-radius` | border-radius |
| `--ls-text` | font-size |
| `--ls-border` | border-width |

Depth classes are applied automatically by the optional `thamanyan.js` script on each `.t-layout`, or add `ls-d0` … `ls-d5` manually.

**Contract:** ParajanovCS uses **only** ThamanyanLS tokens for padding, gap, radius, font-size, border-width. Fallback when ThamanyanLS is not loaded: e.g. `var(--ls-padding, 0.5rem 1rem)`.

---

## SaryanTS (Theme System) — colors only

### Root (user input)

| Variable | Type | Description |
|----------|------|-------------|
| `--hue` | number | 0–360, base hue |
| `--chroma` | number | base chroma (e.g. 0.15) |

### Derived (internal)

| Variable | Description |
|----------|-------------|
| `--chroma-bg` | background chroma |
| `--chroma-text` | text chroma |
| `--chroma-action` | primary/action chroma |
| `--chroma-alert` | alert/semantic chroma |
| `--hue-secondary` | secondary hue |

### Semantic (ParajanovCS uses these)

| Variable | Usage |
|----------|--------|
| `--bg-dark`, `--bg`, `--bg-light` | backgrounds |
| `--text`, `--text-muted` | text |
| `--highlight` | highlight |
| `--border`, `--border-muted` | borders |
| `--primary`, `--secondary` | actions |
| `--danger`, `--warning`, `--success`, `--info` | semantic |
| `--glass-bg`, `--glass-border` | glass |

**Contract:** ParajanovCS uses **only** these semantic (and if needed derived) variables for colors.

---

## ParajanovCS (Component System)

- **Sizes:** `var(--ls-*)` from ThamanyanLS, with fallback.
- **Colors:** `var(--primary)`, `var(--bg)`, `var(--text)`, etc. from SaryanTS only.
- **No** new spacing/color scales.
