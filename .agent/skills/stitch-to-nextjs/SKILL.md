---
name: stitch-to-nextjs
description: Use to convert Stitch HTML into Next.js pages and the shared component system (layouts, ui kit, role navigation, i18n).
---
Routes: app/(public): / properties properties/[id] post-property post-requirement developers about contact privacy terms. app/(auth): register register/[role] register/submitted login resend-pin. app/account-status. app/buyer app/seller app/agent app/developer app/admin (each with its own layout + sidebar from lib/nav.ts).
Folders: components/layout (PublicShell DashboardShell Sidebar Topbar MobileNav) components/ui (Button Input Select DateTime Textarea Badge StatusBadge Card PropertyCard(no image) DataTable FilterPanel Modal ConfirmDialog RejectReasonModal Empty Skeleton Alert Timeline Stepper Tabs Pagination) lib/nav.ts lib/mock/ lib/format.ts (formatBDT lakh/crore) messages/bn.json messages/en.json.
Order: (1) foundation once: Stitch tailwind config -> tailwind theme, remove CDN scripts, fonts via next/font (Inter + Noto Sans Bengali), ui kit, shells. No pages. (2) then ONE page per task.
Rules: server component by default, 'use client' only for filters, modals, tabs, forms. Typed mock data in lib/mock first. Keep Stitch classes, do not restyle. UI text in bn.json/en.json, Bangla default. No <img> for properties anywhere except admin image manager. Every list page: loading.tsx, empty and error state. After each page: npm run build, fix type errors only.
