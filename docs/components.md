# Component Reference

| Component | Classes | Description |
|-----------|---------|-------------|
| **Button** | `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-neutral`, `.btn-ghost`, `.btn-soft`, `.btn-danger`, `.btn-success`, `.btn-warning`, `.btn-info`, `.btn-outline` | Variants: primary, secondary, neutral (gray), soft (light bg), ghost, semantic, outline |
| | `.btn-xs`, `.btn-sm`, `.btn-lg`, `.btn-xl`, `.btn-block`, `.btn-circle` | Sizes and modifiers |
| | — | `:active:not(:disabled)` — scale + brightness/background feedback. Respects `prefers-reduced-motion`. Focus ring via `:focus-visible`. |
| **Input** | `.input`, `.input-sm`, `.input-lg` | Text input with focus, invalid, disabled, readonly states |
| | — | `aria-invalid="true"` for error. Autofill styled to match theme. Respects `prefers-reduced-motion`. |
| **Card** | `.card`, `.card-header`, `.card-body`, `.card-title`, `.card-actions`, `.card-footer` | Card container and parts |
| | `.card-bordered`, `.card-flat`, `.card-glass` | Variants: bordered, flat (no shadow), glass |
| **Alert** | `.alert`, `.alert-info`, `.alert-success`, `.alert-warning`, `.alert-danger` | Semantic alerts |
| **Badge** | `.badge`, `.badge-primary`, `.badge-secondary`, `.badge-success`, `.badge-warning`, `.badge-danger`, `.badge-info`, `.badge-ghost`, `.badge-outline` | Pills/chips with semantic variants |
| **Label** | `.label`, `.label-text`, `.label-alt` | Form label with optional helper |
| **Textarea** | `.textarea`, `.textarea-sm`, `.textarea-lg` | Multi-line text input |
| **Select** | `.select`, `.select-sm`, `.select-lg` | Native select dropdown |
| **Checkbox** | `.checkbox`, `.checkbox-primary`, `.checkbox-secondary`, `.checkbox-sm`, `.checkbox-lg` | Checkbox input |
| **Radio** | `.radio`, `.radio-primary`, `.radio-secondary`, `.radio-sm`, `.radio-lg` | Radio input |
| **Divider** | `.divider`, `.divider-horizontal`, `.divider-primary`, `.divider-muted` | Horizontal/vertical separator |
| **Progress** | `.progress`, `.progress-primary`, `.progress-success`, `.progress-warning`, `.progress-danger` | Progress bar |
| **Toggle** | `.toggle`, `.toggle-primary`, `.toggle-secondary`, `.toggle-success`, `.toggle-warning`, `.toggle-danger` | Switch-style checkbox |
| | `.toggle-sm`, `.toggle-lg` | Sizes |
| **Link** | `.link`, `.link-primary`, `.link-secondary`, `.link-success`, `.link-info`, `.link-warning`, `.link-danger` | Styled anchor |
| | `.link-hover` | Underline only on hover |
| **Spinner** | `.spinner`, `.spinner-primary`, `.spinner-secondary`, `.spinner-sm`, `.spinner-lg` | Loading indicator |
| **Table** | `.table`, `.table-zebra`, `.table-sm`, `.table-lg` | Styled table |
| **Breadcrumb** | `.breadcrumb` | Navigation path with `ul > li` |
| **Fieldset** | `.fieldset`, `.fieldset-legend`, `.fieldset-bordered` | Form group with legend |
| **File input** | `.file-input`, `.file-input-sm`, `.file-input-lg` | File upload input |
| | `.file-input-primary`, `.file-input-secondary`, `.file-input-ghost` | Color variants |
| **Avatar** | `.avatar`, `.avatar-placeholder`, `.avatar-rounded` | User thumbnail |
| | `.avatar-sm`, `.avatar-md`, `.avatar-lg` | Sizes |
| | `.avatar-online`, `.avatar-offline` | Presence indicator |
| | `.avatar-group` | Stacked avatars |
| **Skeleton** | `.skeleton`, `.skeleton-text` | Loading placeholder |
| **Pagination** | `.pagination` | Page nav container (use `.btn` inside) |
| **Range** | `.range`, `.range-sm`, `.range-lg` | Styled slider |
| | `.range-primary`, `.range-secondary`, `.range-success`, `.range-warning`, `.range-danger` | Color variants |
| | — | Focus ring via `:focus-visible`. `:disabled` — opacity, cursor. Respects `prefers-reduced-motion`. |
| **Kbd** | `.kbd`, `.kbd-sm`, `.kbd-lg` | Keyboard shortcut keycap |
| **List** | `.list`, `.list-row`, `.list-col-grow`, `.list-col-wrap` | Vertical list layout |
| **Modal** | `.modal`, `.modal-box`, `.modal-header`, `.modal-body`, `.modal-footer`, `.modal-close` | Overlay dialog via `:target` or checkbox |
| **Dropdown** | `.dropdown`, `.dropdown-trigger`, `.dropdown-content`, `.dropdown-item`, `.dropdown-divider` | Opens on `:focus-within` or checkbox |
| **Tooltip** | `.tooltip`, `.tooltip-content`, `data-tip` | Hover/focus hint |
| | `.tooltip-top`, `.tooltip-bottom`, `.tooltip-left`, `.tooltip-right` | Placement |
| **Menu** | `.menu`, `.menu-item`, `.menu-item-active`, `.menu-divider` | Vertical action list |
| **Drawer** | `.drawer`, `.drawer-side`, `.drawer-content`, `.drawer-overlay` | Slide-out panel (checkbox) |
| | `.drawer-side-left`, `.drawer-side-right` | Placement |
| **Navbar** | `.navbar`, `.navbar-start`, `.navbar-center`, `.navbar-end` | Top navigation (grid: start \| center \| end) |
| | `.navbar-brand`, `.navbar-menu`, `.navbar-toggle`, `.navbar-link` | Logo, links, hamburger toggle, nav link style |
| | — | Hamburger animates to X when menu open. Focus ring, `prefers-reduced-motion`. |
| **Hero** | `.hero`, `.hero-content`, `.hero-title`, `.hero-subtitle`, `.hero-actions` | Landing section |
| **Toast** | `.toast`, `.toast-item`, `.toast-show` | Notification (`.toast-show` or `:target`) |
| | `.toast-success`, `.toast-warning`, `.toast-danger`, `.toast-info` | Variants |
