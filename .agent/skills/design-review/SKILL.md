---
name: design-review
description: Use first, before converting Stitch HTML. Read-only audit of design/ against docs/requirements.md. Writes docs/REVIEW.md only.
---
List design/ files, open each once. Write docs/REVIEW.md (max 150 lines), no code changes:
1. Inventory: file -> screen number (docs/stitch-prompt.md, 1-86) -> role. List missing screens.
2. Tokens actually used: colors, fonts, radius, spacing. Propose one palette for tailwind theme.
3. Repeated blocks to extract: headers, footers, sidebars (per role), topbar, tables, cards, badges, form fields, modals, pagination, filters. Say which files use each.
4. Rule violations (hard rules in .agent/rules/project.md): property images or image placeholders outside admin; public title; owner phone or full address on public/buyer pages; inquiry, visit ID, commission text; buyer creating offers; OTP step at registration.
5. Code issues: CDN scripts, inline scripts, hardcoded data, not responsive, missing empty/loading/error states, missing labels, low contrast.
6. Route map and per-role nav (lib/nav.ts) proposal.
Do not fix anything.
