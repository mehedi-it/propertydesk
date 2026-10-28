# PropertyDesk — Production Polish Checklist & Progress

Tracking implementation according to `docs/requirements.md` and `.agent/rules/project.md`.

---

## Phase A: Content and Contact
- [x] 1. Contact settings: Add admin-editable settings (`whatsapp_number`, `phone`, `email`, `office_address`, `office_hours`) with 60s cache, audit logs, and `normalizeBdMobile` validation. Public pages read from settings; purge hard-coded/fake numbers, addresses, emails, fake stats, testimonials, and company claims from Stitch.
- [x] 2. WhatsApp integration: Create `components/ui/whatsapp-button.tsx` and `buildWhatsAppLink(message)` (`https://wa.me/<number without +>?text=<encoded>`). Show floating button on public pages and buyer, seller, agent, developer dashboards (hidden on admin; hidden if not configured). Place contextual WhatsApp links on top bar, footer, `/contact`, property details (`[Display ID], [Auto Label]`), `/post-property`, `/post-requirement`, `/login`, `/register/submitted`, `/register/pending`, `/account-status`, `/resend-pin`.
- [x] 3. Cleanup: Delete `app/spike`; make `/ui-states` demo sheets return `notFound()` in production (keep `access-denied`, `page-not-found`, `session-expired`). Fix console warnings (textarea children to `defaultValue`, SVG kebab-case attributes to camelCase). Add `suppressHydrationWarning` to `<body>` in `app/layout.tsx`.
- [x] Commit: `phase A`

---

## Phase B: Login and Registration
- [x] 4. Audit & simplify auth pages: `/login`, `/register`, `/register/[role]`, `/register/submitted`, `/register/pending`, `/account-status`, `/resend-pin`, `/change-pin`. Remove unneeded marketing blocks, fake stats, social login, password resets, OTP wording, extra non-SRS fields. Keep only required fields per role, Bangla helper text, primary action, flow switcher, and WhatsApp help.
- [x] 5. UX standards: Labels above inputs, inline Bangla validation messages, mobile `+880` prefix box, PIN field show/hide toggle, loading spinner & disabled submit state, error summary on failure, focus first error, autocomplete attributes, 16px min font on mobile inputs, keyboard accessible, min 44px tap targets. Registration success explains admin review & SMS PIN in 2 lines.
- [x] Commit: `phase B`

---

## Phase C: Admin Listing and User Management
- [x] 6. Direct Admin Listing Management: Admin can create listing directly for any user or as admin-owned across all categories (`flat/apartment`, `land/plot`, `building`, `development`) with full private fields & Cloudinary image upload. Edit every field of any listing, publish/unpublish, mark sold/reactivate, duplicate, soft-delete, and restore. Audited and server-guarded. SQL filters, 20/page pagination, reference search.
- [x] 7. Direct Admin User Management: Admin can create user directly (any role; agents with company EPIC/BTI/CPDL/Other). Immediately approved, PBKDF2 PIN generated and queued via SMS (never shown/logged). Edit user details, suspend, reactivate.
- [x] 8. Taxonomy Controls: Verify admin can add, rename, and deactivate areas and categories; ensure public forms and filters dynamically read active ones.
- [x] Commit: `phase C`

---

## Phase D: Demo Content (Local Only)
- [x] 9. Demo Data Scripts: Create `db/demo-content.sql` and `db/demo-remove.sql` with IDs starting with `demo_`. Owners and agents have NO `pin_credentials`. Include 5 agents (EPIC, BTI, CPDL, Other, Other), 8 owners, 24 realistic listings with `DEMO-PRIVATE-<n>` markers, 10 buyer reqs, 3 developer reqs, matches, visits, offers, 2 deals, notifications, SMS logs. Add `db:demo:local` and `db:demo:remove:local`. Extend `scripts/check-privacy.mjs` to fail on `DEMO-PRIVATE-`.
- [x] Commit: `phase D`

---

## Phase E: Quality Pass & Hardening
- [x] 10. List Pages & Interactions: Loading skeletons, empty states with helpful guidance & next action, error states, pagination, confirm dialogs for destructive actions, toast notifications for server actions, Bangla-first text with English toggle, consistent dates (`dd/mm/yyyy`), formatted prices (lakh/crore via `lib/format.ts`).
- [x] 11. Responsive Design: 375px, 768px, 1280px passes (no horizontal overflow, responsive tables/cards, sticky header clearance, WhatsApp button positioning).
- [x] 12. SEO & Meta: Unique title & description per public page, Open Graph tags, favicon, `robots.txt` disallowing dashboards/API, dynamic `sitemap.xml`, `noindex` on dashboards/auth, `lang="bn"`.
- [x] 13. Accessibility: Visible focus rings, labels for all inputs, alt text compliance (zero images outside admin), semantic headings, WCAG AA color contrast.
- [x] 14. Verification: Run `npm.cmd run build`, `scripts/check-rules.mjs`, `scripts/check-privacy.mjs`, and `scripts/smoke.mjs`. Update `docs/PAGE-AUDIT.md` and `docs/POLISH-PROGRESS.md`.
- [x] Commit: `phase E: polish`
