# Project memory

## Product intent & audience

- LegalTrack: law-firm case management web app. Frontend-only MERN-style React + Vite + TypeScript + Tailwind; no backend yet — mock data layer designed to be swapped for a real API.
- Three roles: Admin (full access, approvals, lawyer assignment), Lawyer (only assigned cases), Client (own cases, shared docs, plain-language views). Demo logins: admin@/lawyer@/client@legaltrack.demo.
- Modules: login/registration (new clients "Pending" until Admin approval), clients, lawyers, courts, cases (auto case numbers LT-<YEAR>-<TYPECODE>-####), hearings, documents (Internal vs Shared), status workflow with outcomes, notifications, reports (CSV export), settings, AI Assistant panel, command palette.
- Build order matters: theme/shell → auth → admin dashboard → entities → cases → calendar → docs/status → notifications/reports/etc → lawyer/client views + polish.

## Brand personality & voice

- Premium, warm, authoritative legal-professional tone.
- AI answers carry the notice "AI-generated, verify before relying on it"; AI is read-only and permission-scoped.
- Client-facing copy is plain language; admin/legal copy is professional.

## Visual design & UX direction

- Tokens: dark espresso sidebar gradient (#14100D → #1C1510), cream canvas #F3EADF, cards #FBF6EE (18px radius, 1px #EADFCF border, soft shadow), ink #2A2018, muted #7B6C5B. Gold gradient #E8B96A→#C98A33 for active nav pill, primary buttons, current step; gold-soft #F5E3C3 for pills/icon circles; darker gold #9A6A1F for gold text on cream. Semantic green #2E9E5B, blue #4F7BD0, red #E5412D.
- Fonts: Playfair Display (logo, hero greeting, big titles), Inter (UI), JetBrains Mono (case numbers). Lucide icons only.
- Layout: 240px collapsible sidebar (drawer on mobile) with role-based menu, support card, user card, v2.0.0; top bar with search pill (Ctrl+K cmdk palette), bell with unread badge, light/dark theme toggle (persisted), avatar menu.
- Admin dashboard pattern: hero banner with CSS/SVG Lady Justice illustration and serif quote "Justice delayed is justice denied."; five stat cards with gold-soft icon circles, trends, sparklines; analytics chart + success-rate ring; upcoming hearings list; case progress stepper; dark AI assistant card with chips; activity timeline; quick actions grid; case distribution donut; dark promo banner. Lawyer/client dashboards reuse components, client UI mobile-first and simpler.
- Case detail: mono case number with copy button, status pill, stepper, tabs Overview/Hearings/Documents/Timeline/History. Create Case is a 5-step wizard (Client, Details, Court, Lawyers, Review).
- Calendar: FullCalendar (month/week/day/list), events colored by case type, click opens drawer.
- Quality bar: responsive at 1280/1024/640, keyboard accessible with focus rings, skeleton loaders, empty states with primary action, error toasts with retry, confirmation modals for destructive actions, framer-motion used lightly.
- Folder conventions: components/ui, components/layout, components/dashboard, pages, hooks, services/api, mock (seed + store), types, lib; `@/` path alias per `.bolt/prompt`.

## Decisions, constraints & rationale

- Mock service layer under `src/services/api/*` (auth, clients, lawyers, courts, cases, hearings, documents, notifications, dashboard, reports, ai); each mirrors REST endpoints under /api/v1, returns `{ data, meta }` or throws `{ code, message }`; 300–600ms simulated latency; in-memory store persisted to localStorage; components consume only via TanStack Query hooks.
- `VITE_USE_MOCK=true` env flag: false switches same functions to axios against `VITE_API_URL` — README documents the switch and demo logins.
- Seeded data: 3 courts with courtrooms, 6 lawyers, 15 clients (3 pending), ~30 cases across Civil/Criminal/Family/Property/Corporate, ~25 hearings in next 30 days, docs, history, notifications.
- Role permissions enforced inside mock services; out-of-scope records behave as "not found".
- Business rules: read-only case numbers with copy; only Admin assigns lead + additional lawyers; hearing scheduling validates court/courtroom, warns on lawyer overlap ("save anyway"), supports reschedule/cancel/complete with outcome and next date; status workflow with valid-next-status map, final statuses require outcome (won/lost/settled/dismissed/withdrawn), remarks + "visible to client" toggle; documents drag-and-drop (PDF/DOC/DOCX/JPG/PNG, ≤10MB), visibility toggle, preview/download via object URLs/base64; Success Rate = (won + settled) / closed-with-outcome, excluding withdrawn; pending clients blocked from sign-in with clear message; admin bulk approve/reject with reason.
- Libraries locked to: react-router-dom, @tanstack/react-query, react-hook-form + zod, recharts, @fullcalendar (react + daygrid/timegrid/list/interaction), lucide-react, date-fns, cmdk, sonner, framer-motion — avoid adding others (per `.bolt/prompt`).
- Build verified: production build and TypeScript checks pass.

## Open questions & assumptions

- Dashboard KPI numbers may be served from a seeded stats service so totals look like the template rather than deriving strictly from the ~30 seeded cases — assumed acceptable.
- Actual backend API contract is assumed to match the mirrored /api/v1 endpoints; unverified until a real API exists.
- AI Assistant is fully mocked with a few helper functions (summarize case, find documents, next hearing, case status) with source links; real AI integration is out of scope.
- No real file storage — documents persist only as base64/object URLs in localStorage; size/durability limits untested at scale.