# Frame Cipher Admin Redesign Spec (shared by all workers)

Goal: turn the admin panel into a clean, professional SaaS dashboard (Linear / Vercel / Stripe Dashboard feel). Typography, buttons, inputs, tables, cards, badges, modals and the text editor must all be consistent.

## Hard rules
1. **Zero functional changes.** Keep every state variable, handler, effect, API/Firestore call, prop, data field, route, and piece of logic exactly as it is. Only change markup classes / presentational wrappers / icon choices. Do not delete features, fields, buttons, sections or copy. Do not rename exports or change props of exported components (adding optional props is fine).
2. Use the shared kit in `src/components/admin/ui.tsx` (import from `@/components/admin/ui`): `Button`, `LinkButton`, `IconButton`, `buttonClass()`, `PageContainer`, `PageHeading`, `Card`, `CardHeader`, `Field`, `Input`, `Textarea`, `Select`, `SearchInput`, `inputClass`, `textareaClass`, `selectClass`, `labelClass`, `hintClass`, `Badge`, `badgeClass()`, `StatCard`, `EmptyState`, `Tabs`, table class constants (`tableClass`, `theadClass`, `thClass`, `tdClass`, `trClass`), `cx`. Read that file first. Using the class-string helpers (`buttonClass`, `inputClass`, ...) on existing elements is often the safest way to restyle without touching logic.
3. The layout shell (sidebar, sticky header, page background) is handled by the coordinator. Pages still render `<AdminHeader title=... subtitle=... />` at the top (it now also accepts an optional `actions?: React.ReactNode`). Below it, wrap page content in `<PageContainer>` instead of ad-hoc `px-4 ... max-w-7xl` wrappers. Remove page-level `min-h-screen bg-[#F8FAFC]` wrappers' background colors (the shell paints `#F6F6F7`); a plain `<div>` wrapper is fine.
4. `src/components/admin/admin-theme.css` provides `.admin-shell` tokens and `.admin-prose` (publication-style typography for rich-text writing surfaces). It is loaded by the shell already; don't import it again.
5. Run `npx eslint <your files>` and `npx tsc --noEmit -p .` (filter output to your files) before reporting. Fix all errors you introduced. PowerShell 5.1: no `&&`; use `;`. Import alias `@/` maps to `./src/`.
6. Only edit the files assigned to you. Do not edit `ui.tsx`, `admin-theme.css`, `AdminHeader.tsx`, `AdminSidebar.tsx`, `AdminLayoutClient.tsx`, `AdminMobileNav.tsx`, `MetricCard.tsx`, `app/admin/page.tsx`, `app/admin/login/page.tsx`. If you truly need a new kit primitive, define it locally in your file.

## Visual language
- Palette (light workspace): text `#09090B`, secondary `#3F3F46`, muted `#71717A`, subtle `#A1A1AA`; surfaces `#FFFFFF`, muted `#FAFAFA`, hover `#F4F4F5`; borders `#E4E4E7`, strong `#D4D4D8`. Brand accent purple `#7C3AED` (hover `#6D28D9`, soft bg `#F5F3FF`, soft border `#DDD6FE`). Status: success `#16A34A`, warning `#D97706`, danger `#DC2626`, info `#0369A1`.
- **Replace the old blue accent** (`#1D4ED8`, `#2563EB`, `#EFF6FF`, `#BFDBFE`, `#DBEAFE`, `#3B82F6` used as primary/active) with the purple accent equivalents. Replace slate hexes (`#0F172A`→`#09090B`, `#334155`/`#475569`→`#3F3F46`, `#64748B`→`#71717A`, `#94A3B8`→`#A1A1AA`, `#E2E8F0`→`#E4E4E7`, `#CBD5E1`→`#D4D4D8`, `#F1F5F9`→`#F4F4F5`, `#F8FAFC`→`#FAFAFA`). Chart/series colors may stay multi-color but lead with `#7C3AED`.
- **Typography (most important):**
  - NO `uppercase` + `font-bold` + `tracking-wider` shouting headings/labels/buttons. Use sentence case.
  - Page title: handled by AdminHeader / `PageHeading` (24px semibold).
  - Card/section title: `text-[15px] font-semibold tracking-tight text-[#09090B]` (or `CardHeader`).
  - Body: `text-sm` (14px) `text-[#3F3F46]`. Secondary/meta: `text-[13px]` or `text-xs` `text-[#71717A]`.
  - Form labels: `labelClass` (13px medium). Never below 12px for readable text; `text-[10px]`/`text-[11px]` only for tiny counters/badges.
  - Numbers/metrics: add `adm-num` (tabular-nums), `font-semibold tracking-tight`.
  - Weights: 400 body, 500 labels/tabs, 600 titles/buttons. Avoid `font-bold` except metric values or editor content headings.
- **Radii:** cards `rounded-xl`, buttons/inputs `rounded-lg`, badges `rounded-md`, avatars `rounded-full`. No `rounded-2xl`/`rounded-3xl` on ordinary cards.
- **Shadows:** cards `shadow-[0_1px_2px_rgba(9,9,11,0.04)]`; popovers/modals `shadow-[0_12px_32px_-8px_rgba(9,9,11,0.16)]`. No heavy `shadow-xl` on cards.
- **Buttons:** one primary (purple filled) per area; secondary = white bordered; ghost for toolbars; danger = red outline. Heights 32/36/44px. Icon size `h-4 w-4`.
- **Inputs:** 36px tall, `rounded-lg`, purple focus ring (`inputClass`).
- **Tables:** `theadClass` (light gray header, 12px medium muted, sentence case), rows with `trClass`, cells `tdClass`, wrapped in a `Card padded={false}` with `overflow-x-auto`.
- **Badges/status pills:** `Badge` with tones; not oversized rounded-full bold chips.
- **Modals/drawers:** backdrop `bg-[#09090B]/40 backdrop-blur-[2px]`, panel `rounded-xl bg-white border border-[#E4E4E7]` + popover shadow, header with 15px semibold title + close `IconButton`, footer right-aligned buttons separated by `border-t border-[#F4F4F5]`.
- **Empty states:** `EmptyState`.
- Emoji used as UI icons (🟢 etc.) should be replaced with lucide icons or a colored dot.
- Explicit transitions only (`transition-colors`), no `transition-all`.
