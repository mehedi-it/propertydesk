# PropertyDesk — System Requirements (FINAL, build-ready)

Real estate marketplace + buyer/developer matching platform. Chattogram, Bangladesh.
Source: client's final SRS (after meeting). This file replaces the first requirements document.
Language of this file: English. UI language: Bangla (default) + English toggle.

## 0. How an AI/developer must use this file

- This file is the single source of truth for BUSINESS RULES. `docs/stitch-ui-prompt.md` and `design/` are for LOOK AND LAYOUT only. If they disagree, this file wins (see section 20).
- Do not add modules, screens, or fields that are not written here. Ask instead.
- Read only the section you need for the current task. Build in the order of section 17.
- Anything marked **ASSUMPTION** is a decision made to fill a gap. Keep it configurable and list it for client confirmation (section 19).

## 1. What the system does

Admin-controlled marketplace. Users register, admin approves them manually, they log in with mobile + PIN received by SMS.

Flow A (listing): Seller/Agent submits property + images -> Admin reviews (incl. private images) -> Approve & publish -> public text-only listing -> auto-match with Buyer requirements -> Admin gets SMS/in-app alert -> site visit -> offer/negotiation -> deal status -> property Sold.

Flow B (buyer): Buyer posts requirement -> system matches Active properties -> buyer sees suggested matches (text-only) -> requests site visit -> admin confirms -> offer/negotiation -> Closed Won.

Flow C (development): Owner posts "Land for Development" -> Developer posts land requirement -> system matches -> admin reviews -> visit/negotiation -> deal status.

Business model: independent agent platform. Agents bring properties from companies such as EPIC, BTI, CPDL or Other.

## 2. Hard rules (never break)

1. **Images are admin-only.** No property image, thumbnail, or image URL goes to public, buyer, seller, agent, or developer, on any page or API. Upload preview happens locally in the uploader's browser only.
2. **Nothing is public without admin approval.**
3. **Private fields never appear** in public pages, public API, search results, exports, or non-admin responses (section 5.3).
4. **No Inquiry module. No Visit ID shown anywhere. No commission calculation, ledger, payment, or report.** The agent "Percentage Note" is an admin-only text field; it never computes money.
5. **No restricted action before account approval.**
6. **PIN is never stored in plain text and never written to logs, audit logs, SMS logs, or reports.**
7. **Every admin change writes an audit log** (before and after values).
8. **Server-side checks on everything.** Hiding a button in the UI is not security.

## 3. Roles and permissions

Six roles: `public` (not logged in), `buyer`, `seller`, `agent`, `developer`, `admin` (Master Super Admin).

| Role | Can do | Cannot do |
|---|---|---|
| Public | View Active listings (public fields, text only), search, filter | See images, private fields, anything restricted |
| Buyer | Register; post/edit/close own requirements; search; wishlist; recently viewed; view suggested matches; request site visit; see own visit and requirement status | See owner info, bottom price, images, other buyers' data |
| Seller | Register; post property + upload images; see own post status and admin feedback; request correction | See images after upload, see buyers, edit after approval without a correction request |
| Agent | Register with company (EPIC/BTI/CPDL/Other); submit properties (with owner info); see own listings and status; see approved matches on own listings | See other agents' records, percentage note, images |
| Developer | Register; post land requirements; see matched land listings (public fields only); follow proposal progress | See owner contact, images, private fields |
| Admin | Everything: approve users and listings, see all fields and images, matching, visits, offers, deals, SMS settings, reports, roles, audit logs, settings | Nothing is hidden, but all changes are logged |

Rules: record-level permission (users see only their own records) and field-level permission (section 5.3). Permissions live in one file `lib/permissions.ts`.

## 4. Registration and login

### 4.1 Registration
- Separate forms: Buyer, Seller, Agent, Developer.
- Fields: full name, mobile (valid Bangladesh mobile, canonical format `+8801[3-9]\d{8}`, accepted as 01XXXXXXXXX, 1XXXXXXXXX, 8801XXXXXXXXX, or +8801XXXXXXXXX; stored strictly in +880 form), role, email (optional), terms accepted. Agent and Developer also: company (Agent: EPIC / BTI / CPDL / Other with name), and extra profile fields.
- Duplicate mobile numbers are rejected (checked using canonical +880 form).
- After submit: account status = `Pending Approval`. The user sees an Account Status page.

### 4.2 Approval and PIN
1. Admin reviews and Approves or Rejects (reject needs a reason).
2. On approve: SMS with login PIN. Generated PINs draw 6 characters from `[A-Z0-9@#$]` (excluding lookalikes O and I) using rejection sampling.
3. On reject: in-app status shown; SMS optional by setting.

### 4.3 Login
- Login = registered mobile (+880 form) + PIN.
- PIN rule: exactly 6 characters matching `^[A-Z0-9@#$]{6}$` (uppercase letters, digits, @, #, $). Input auto-uppercases.
  - Stored hashed via PBKDF2-SHA256 (100,000 iterations). Initial PIN expires in 48 hours if unused (setting). Plain PIN is NEVER logged or stored in logs/notifications.
  - User can change PIN after login.
  - "Resend PIN" generates a new PIN, invalidates the old one, 60-second cooldown, max 3 per day per mobile.
  - 5 wrong attempts lock the account for 15 minutes (settings). Rate limit by mobile (+880 form) and IP. Turnstile on login and resend.
- Session: signed HttpOnly cookie. Account statuses: `Pending Approval`, `Approved`, `Rejected`, `Suspended`, `Deactivated`. Non-approved users can only see the Account Status page.
- Admin account is created by seed script. Admin area is also protected by Cloudflare Access.

## 5. Properties

### 5.1 Categories (all required)
Land, Residential Plot, Commercial Plot, Flat/Apartment, Residential Building, Commercial Building, Land for Development, Developer Project.
Listing purpose: `Sale` or `Development Proposal`. Each category has its own form; show only relevant fields. Each post gets an automatic Property ID (e.g. `PROP-1024`).

### 5.2 Fields
Common (all categories):
- Property ID (auto), category, listing purpose
- Property Title (private, admin only)
- Division, district, city/upazila, area/mohalla; block, road no, sector, full address (private)
- Size, size unit, asking price, price type (total / per unit), negotiable (yes/no)
- Description, road width and access, facing, corner plot (yes/no), condition, utilities and facilities
- Legal/verification status, listing agent, source company/developer, listing date, last updated

Land / Plot extra: land type and use, front road width, frontage and plot direction, land level/current condition, boundary wall, electricity/water/gas, ownership, mutation and khajna status, document verification status, development-ready status.

Flat extra: size, bedrooms, bathrooms, drawing/dining/kitchen/balcony, floor no and total floors, lift, generator, parking, utilities, building age, interior condition, light/air/surroundings, bank loan availability.

Building extra: residential/commercial, land size, total floors, approved-plan floors vs built floors, units per floor, total flats/units, each flat type size and layout, road width and facing, lift/generator/parking/gas/water, current rent and potential rental income, approved plan and legal status.

Development proposal extra (Land for Development): project code, land size and location, road width and frontage, direction and corner, ownership type and legal status, current condition, proposed development ratio (e.g. 50:50), owner's financial expectation, extra money per katha (if any), existing house/rent/utilities, preferred developer/company, extra terms.

Developer Project: minimal fields only (common fields + project description). **See open question Q2.**

### 5.3 Public and private fields

Two lists in code (`lib/visibility.ts`):

- `ALWAYS_PRIVATE` (cannot be made public by anyone): property title, owner name and mobile, alternative contact, full address/block/road/sector, bottom/final price, agent percentage note, company internal info, legal documents and personal documents, admin notes, negotiation notes, listing agent, source company, all images.
- `ADMIN_APPROVABLE` (public only if admin enables on approval; default ON for the first four): property ID (always public), category and general features, general location (division/district/upazila/area), asking price (with price type and negotiable), size and unit, description, road width, facing, corner, condition, utilities, verification badge.

Implementation: each property stores `public_fields` (list). One serializer per audience: `toPublicProperty()`, `toBuyerProperty()`, `toDeveloperProperty()`, `toOwnerProperty()`, `toAdminProperty()`. Pages and APIs never return raw database rows.

Public display name: because the title is private, the public card uses an auto-generated label, e.g. "Residential Plot, 5 Katha, Agrabad". **ASSUMPTION.**

### 5.4 Size units and conversion
Units: Katha, Shatak/Decimal, Bigha, Square feet, Square meter.
Store the original value and unit, plus a normalized `size_sqft`. Conversion factors are in System Settings. **ASSUMPTION (confirm, varies by region):** 1 katha = 720 sqft, 1 decimal = 435.6 sqft, 1 bigha = 20 katha = 14,400 sqft, 1 sqm = 10.7639 sqft.

### 5.5 Price
Asking price is required and greater than 0. Bottom price is a separate private field, optional. Public price and bottom price are never mixed.

### 5.6 Status and approval
Workflow: `Draft` -> `Pending Approval` -> `Approved` -> `Active`.
Alternatives: `Pending Approval` -> `Correction Requested` (user edits, resubmits to Pending) or `Rejected` (reason required).
Other: `Under Negotiation`, `Sold/Closed`, `Inactive`, `Archived`.
Verification status is separate: `Not Verified`, `Pending`, `Verified`, `Failed`.
- Admin can verify info, request correction, approve, publish, unpublish, reject. "Approve & Publish" sets Active in one step.
- Only `Active` listings appear in public search and in matching.
- Closed Won deal sets the property to `Sold/Closed`. Only admin can reactivate.
- Duplicate detection: when a new listing has the same owner mobile, category, area, and a similar size, warn admin (do not block).

### 5.7 Images and documents
- At least 1 image required. Cover image, reorder, remove, preview (local) at upload time.
- **ASSUMPTION limits:** JPG/PNG/WebP, max 10 images, compress in browser to about 300 KB to 2 MB each. Documents: PDF/JPG, max 5 MB.
- Validate file type by content, not only extension, on the server.
- Stored in a private R2 bucket. Served only through an admin-checked route, never through a public URL.
- Admin: preview, upload, delete, reorder, set cover, download. Documents are admin-only.

## 6. Requirements

### 6.1 Buyer requirement
Fields: Requirement ID (auto, e.g. `BUY-208`), category, preferred areas (one or more), budget, size and unit, road width needed (optional), preferred features (optional), purchase timeline (optional), buyer name and mobile (private), comments (private), status.

Budget and size each accept one of: `exact`, `approximate`, or `range (min-max)`. They are not forced into min-max. **ASSUMPTION:** "approximate" means plus or minus 10% (setting).

Required: category, preferred area, budget, size and unit, buyer name, valid mobile. Validation: min <= max, values > 0, clear Bangla error messages, never clear the form on error.

Status: `Draft`, `Pending Approval`, `Active`, `Matched`, `Contacted`, `Visit Scheduled`, `Purchased/Closed`, `Cancelled`, `Expired`. A requirement can have many matches; a match never closes it. Admin approval of requirements is ON by default (setting).

### 6.2 Developer requirement
Fields: Requirement ID (`DREQ-xx`), company name, preferred areas, minimum/preferred land size and unit, road width and frontage, land type and use, development ratio, financial terms for owner, legal/approval needs, contact (private), status (`Draft`, `Pending Approval`, `Active`, `Matched`, `Closed`, `Cancelled`, `Expired`). Same exact/approximate/range option for size.

## 7. Matching engine

Two matchers. Rules and tolerances come from System Settings and are editable by admin.

### 7.1 Buyer <-> Property
Compare Active properties with Active buyer requirements on: category, location, budget vs asking price, size (in sqft), road width, and extra features.

- **Exact Match:** category equal AND area matches one of the preferred areas AND asking price inside the budget AND size inside the size range.
- **Partial Match (not Exact):** category equal AND location is at least the same upazila/city AND price within the budget range widened by `price_tolerance` (default 50%) AND size within the size range widened by `size_tolerance` (default 20%).
- Category must always match. Location level and tolerances are settings.
- Store for each match: type (Exact/Partial), score 0-100 (optional, admin can switch off), matched criteria list, unmatched criteria list.
- **ASSUMPTION score weights:** location 30, price 30, size 25, features 15.

### 7.2 Developer <-> Land for Development
Compare: location, land size, road width and frontage, development ratio, legal status, land condition, owner's terms.
- **Exact:** area matches, size in range, road width at least required, ratio compatible, legal status acceptable.
- **Partial:** upazila matches and size within tolerance; failed items are listed as unmatched.

### 7.3 Triggers
Run when: a property or requirement is submitted/approved; price, size, category, or location changes; budget/location/size of a requirement changes; property status changes.

Excluded always: `Draft`, `Pending`, `Rejected`, `Inactive`, `Archived`, `Sold`.

### 7.4 No duplicates
One match record per (type, property/land, requirement). Re-running updates the same record. Notify admin only for a new match or when Partial becomes Exact.

### 7.5 Execution (free-tier safe)
No heavy work inside the form submit. On a trigger, insert a row in `match_jobs`. A Cron Trigger processes a small batch each run (e.g. 20 jobs). A nightly job re-checks changed records.

### 7.6 Manual matching
Admin can pick a buyer/developer requirement and a property/land, create a match, confirm, dismiss (with reason), and add a note. Match statuses: `New`, `Confirmed`, `Contacted`, `Dismissed`.

### 7.7 Visibility
Buyers and developers see matches as "Suggested match - not a guarantee", with public fields only. Owner contact and private fields stay hidden.

## 8. Site visits

- No separate Visit ID and no Inquiry module. A visit record links to property, buyer (and requirement if any).
- Buyer requests preferred date and time and notes. Admin confirms or reschedules, assigns a representative (admin or agent), records feedback.
- Status: `Requested`, `Confirmed`, `Rescheduled`, `Completed`, `Cancelled`, `No-show`. Cancel needs a reason. Keep full status history.
- Notify buyer (SMS or in-app) on confirm/reschedule.

## 9. Offers, negotiation, deals

- Offers are recorded by admin (or the assigned agent). Fields: property, buyer, proposed price, counter offer, date, notes, status. Never delete old offers; every change is a new row or history entry.
- Deal: property, buyer, deal status, final deal price (private), closing date, notes.
- Deal status: `Pending`, `Negotiation`, `Booking Pending`, `Closed Won`, `Closed Lost`, `Cancelled`. Keep history.
- `Closed Won` sets the property to Sold. Admin can reactivate.
- Buyers see only their status, not prices or notes.

## 10. Notifications and SMS

SMS gateway integration is mandatory. Provider is chosen later (Bangladesh gateway) behind one adapter, `lib/sms.ts`. Credentials are Cloudflare secrets, not stored in the database.

| Event | Recipient |
|---|---|
| Registration approved / account created | Buyer, Seller, Agent, Developer |
| Login PIN generated (PIN text is never logged) | That user |
| New property submitted | Admin |
| Property approved / rejected | Seller or submitting agent |
| New buyer requirement | Admin |
| New developer land requirement | Admin |
| New buyer-property match | Admin |
| New developer-land match | Admin |
| Site visit requested | Admin |
| Site visit confirmed / rescheduled | Buyer, plus the representative if any |
| Deal status updated | Admin, plus related approved user |

- Every SMS is logged: event, recipient, status (`queued`, `sent`, `failed`), time, failure reason, retry count. PIN is masked in the stored text.
- Failed SMS retry automatically up to 3 times (backoff 1, 5, 30 minutes) by Cron; admin can retry by hand.
- Admin can turn each event on or off and set the admin alert mobile numbers.
- In-app notification center for every event (admin sees match alerts here too).
- SMS costs money per message. Keep to the events above.

## 11. Admin dashboard

KPI cards: total properties, active, pending approvals, sold, total buyers and sellers, pending registrations, total agents and developers, active buyer requirements, active developer requirements, new match alerts, upcoming visits, active negotiations, completed deals, failed SMS.

Admin modules: users (buyer/seller/agent/developer) and registration approval; property approval and publishing (see all fields and images, public/private field control); company and agent listing management (including Percentage Note); buyer and developer requirement management; matching (rules, results, manual match); site visits; offers and deals; SMS settings and logs; reports and CSV export; roles and permissions; audit logs; system settings (tolerances, size conversion factors, PIN rules, approval toggles).

Percentage Note: admin-only text such as `1%`, `2%`, `3%`. No calculation.

## 12. Pages

Public: Home, Browse Properties / Search Results, Property Details, Post a Property, Post a Buyer Requirement, Developer / Land Development, Login, Registration, Account Status, About, Contact, Privacy Policy, Terms. "Post" pages require login and approved status.

Public property card and details: text only. Show Property ID, category, general location, size and unit, asking price (negotiable), verification badge, status, approved description and features. Filters: category, division/district/upazila/area, price range, size range and unit, verified only. Sort: newest, price.

Dashboards: Buyer, Seller, Agent, Developer, Admin (each with its own navigation; see section 3).
- Buyer: overview, search, my requirements, create/edit requirement, matched properties, wishlist, recently viewed, visit requests, notifications, profile.
- Seller: overview, my properties, post/edit property, status and admin feedback, correction requests, notifications.
- Agent: overview, my listings, submit property, matches on own listings, assigned visits, notifications.
- Developer: overview, profile, land requirements, create/edit requirement, matched land, progress, notifications.

UI: mobile-first and responsive, Bangla default with English toggle, searchable tables with pagination and sorting, loading/empty/error/success states, confirmation before critical actions, accessible form labels, clear validation messages.

## 13. Reports (admin)

Property listing, property approval, active vs sold, buyer requirement, developer requirement, buyer-property matching, developer-land matching, agent-wise listing (total, approved, pending, sold/closed), company-wise property, site visit, offer and deal, user registration, SMS delivery, monthly/yearly listing.
Filters: date range, category, location, company, agent, status. Export: CSV (admin only; export is audit-logged). **ASSUMPTION:** Excel export can be added later.

## 14. Data model

Every table has: `id`, `created_at`, `updated_at`, and a status where it makes sense. Use soft delete (`deleted_at`) for business records.

- `users`: mobile (unique), name, email?, role, account_status, pin_hash, pin_expires_at, failed_attempts, locked_until, language
- `agent_profiles`: user_id, company (EPIC/BTI/CPDL/Other), company_name
- `developer_profiles`: user_id, company_name, contact_person, office_address, experience, description
- `properties`: display_id, owner_user_id, submitted_by_user_id, category, purpose, private_title, location fields, private address fields, size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price (private), description, road_width, facing, corner, condition, utilities, legal_status, verification_status, listing_agent_id, source_company, percentage_note (admin-only), category_details (JSON), public_fields (JSON), status, admin_feedback
- `property_images`: property_id, r2_key, is_cover, sort_order
- `property_documents`: property_id, r2_key, type
- `buyer_requirements`: display_id, buyer_id, category, areas (JSON), budget_mode/min/max, size_mode/min/max/unit, road_width, features, timeline, comments (private), status
- `developer_requirements`: display_id, developer_id, company_name, areas, size fields, road_width, frontage, land_type, ratio, owner_terms, legal_needs, status
- `matches`: kind (buyer_property | developer_land), requirement_id, property_id, type (exact | partial), score, matched_json, unmatched_json, status, review_note. Unique on (kind, requirement_id, property_id)
- `match_jobs`: type, record_id, status, attempts
- `wishlist`: buyer_id, property_id (unique pair)
- `view_history`: user_id, property_id, viewed_at
- `site_visits`: property_id, buyer_id, requirement_id?, preferred_date, preferred_time, assigned_user_id?, status, notes, feedback, cancel_reason; `visit_status_history`
- `offers`: property_id, buyer_id, proposed_price, counter_offer, notes, status, offer_date (append-only)
- `deals`: property_id, buyer_id, status, final_price (private), closing_date, notes; `deal_status_history`
- `notifications`: user_id, event, title, body, read_at
- `sms_logs`: recipient, event, message_masked, status, failure_reason, retry_count, sent_at
- `audit_logs`: user_id, action, record_type, record_id, previous_value, updated_value, reason, created_at
- `settings`: key, value (tolerances, unit factors, PIN rules, SMS toggles, admin numbers, approval toggles)

No tables for commission, payments, or inquiries.

## 15. Security

Role-based access control, record-level and field-level permission, server-side validation (zod), login rate limiting and Turnstile, hashed PINs, secure private file storage, duplicate user and property detection, audit logging, soft delete with admin restore, scheduled database backup and a tested restore, export permission control, privacy policy and data retention note. NID is not collected unless the client defines purpose, access, and storage separately.

## 16. Technical constraints

- Next.js (App Router, TypeScript) on Cloudflare Workers via `@opennextjs/cloudflare`. Database: Cloudflare D1 with Drizzle. Images and documents: R2 (private). Cron Triggers for SMS retry and matching jobs. Everything on Cloudflare, free plan first.
- Expected load: up to about 1,000 visits per day; admin updates items daily.
- Free-plan limits to design for: 10 ms CPU per request, 100,000 Worker requests per day, no heavy loops. Filter and sort in SQL, add indexes on filter columns, paginate every list (20 rows), cache public pages for about 60 seconds, no heavy libraries.
- No Queues (not confirmed on free plan); use database job tables processed by Cron.
- Do the deployment spike first (section 17, step 0).

## 17. Build order (one task per step, each ends with build + tests)

0. Spike: scaffold, one D1-backed page, deploy; check gzipped bundle size and CPU. Decide Next.js vs fallback.
1. Foundation: Tailwind tokens, fonts (Inter + Noto Sans Bengali), shared UI components and layouts from `design/`, role navigation, i18n (bn/en), mock data.
2. Database schema, migrations, settings seed, admin seed.
3. Auth: registration, admin approval, SMS adapter (can stub), PIN login, sessions, role guards, Account Status page.
4. Properties: post forms per category, validators, private R2 images, public/private serializers, admin approval workflow, public site (search, details). Audit logging helper.
5. Buyer and developer requirements, wishlist, view history.
6. Matching engine, `match_jobs`, Cron, admin match screens, manual match.
7. Site visits, offers, deals, status history.
8. SMS logs, retry, event settings, in-app notifications.
9. Reports, CSV export, audit log screen, settings screens.
10. Security review (every route: role guard, no private leak, no image leak), backup and restore test, deploy.

Suggested first release: steps 0 to 6.

## 18. Acceptance tests (must pass with real tests)

1. Seller cannot submit a property without required fields. Same for buyer requirement.
2. Property ID and requirement ID are created automatically and are unique.
3. No listing is public without admin approval.
4. Approval of a registration sends the SMS; login works with mobile + PIN; 5 wrong PINs lock the account.
5. A public visitor, buyer, seller, agent, and developer all fail to get any property image (page and API).
6. Private fields never appear in public, buyer, or developer responses (test the serializers).
7. Percentage Note is visible only to admin. No commission calculation exists anywhere.
8. New property triggers matching against requirements; new requirement triggers matching against properties.
9. Exact and Partial matches are shown separately; tolerance changes in settings take effect.
10. Sold, Rejected, Inactive properties are excluded from matches and search.
11. No duplicate match or duplicate notification for unchanged conditions.
12. Admin gets SMS and in-app alerts for the events in section 10; failed SMS can be retried; PIN is never in logs.
13. Visit, offer, and deal history is stored; cancelled and rescheduled visits keep history.
14. Closed Won marks the property Sold; only admin can reactivate.
15. Agent sees only own records; reports by agent and company work.
16. Important changes are in the audit log with before and after values.
17. Main features work on mobile, tablet, and desktop.
18. A database backup can be restored.

## 19. Assumptions and open questions (confirm with client)

- Q1. Is the PIN a permanent login credential (assumed) or a one-time code sent at every login? This changes SMS cost a lot.
- Q2. What exactly is a "Developer Project" listing? Who posts it, and who is it matched to?
- Q3. Does a Developer also submit land proposals, or only land requirements? (Owners post "Land for Development"; the Developer role text says "submit land proposals".)
- Q4. Is a Seller allowed to see their own uploaded images later? (Rule 1 says no.)
- Q5. Katha, decimal, and bigha conversion factors for Chattogram.
- Q6. Should rejected registrations get an SMS?
- Q7. Is the ±50% price tolerance correct? It is very wide; it is configurable.
- Q8. Should buyers see offer status, or only visit and requirement status?
- Q9. Should the admin approve buyer and developer requirements before matching (assumed yes)?
- Q10. Is Excel export required, or is CSV enough?

## 20. What changed from the old requirements and the Stitch prompt (ignore the old versions on these points)

Removed or changed from the first requirements:
- No Inquiry module. No Visit ID. No Commission Tracker, payment ledger, or financial reports.
- Images are admin-only (before: shown publicly in cards and galleries).
- Property title is private (before: public title).
- Registration is approved by admin, then SMS PIN (before: OTP verification at signup).
- New: Developer role, developer requirements, developer-land matching, company/agent reports, Percentage Note (admin-only), SMS alerts to admin, manual matching, tolerances in settings.
- Separate Seller and Agent roles (the Stitch prompt merged them as Owner/Agent).

Check the Stitch designs for these gaps before conversion:
- Public cards and details must not have a public title or any image area.
- Registration flow: Pending screen, then PIN arrives after approval (the PIN-verification screen at signup is not needed).
- Separate Seller and Agent dashboards; Agent needs a company field.
- Offers are recorded by admin or agent, not created by the buyer.
- Add: Percentage Note field (admin only), manual match screen, company/agent filters and reports, admin SMS event settings, image manager that is admin-only.
