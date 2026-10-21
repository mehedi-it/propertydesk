# PropertyDesk Client SRS Review Questions (Q1 – Q10)

This document lists the open business architecture questions identified from `docs/requirements.md` (Section 19), along with the production-ready assumption currently implemented in the platform.

---

### Q1. Is the PIN a permanent login credential or a one-time code sent at every login?
- **SRS Question**: *Is the PIN a permanent login credential (assumed) or a one-time code sent at every login? This changes SMS cost a lot.*
- **Built Assumption**: **Permanent credential**.
  - The 6-character alphanumeric PIN is generated upon admin approval or password reset, sent via SMS once, and hashed using PBKDF2 (100,000 iterations + salt).
  - Users reuse this PIN for daily logins, drastically reducing monthly SMS gateway operational costs. Users can reset it via `/resend-pin` or `/change-pin` if forgotten.

---

### Q2. What exactly is a "Developer Project" listing? Who posts it, and who is it matched to?
- **SRS Question**: *What exactly is a "Developer Project" listing? Who posts it, and who is it matched to?*
- **Built Assumption**: **JV & Procurement Listings**.
  - Registered Developers post corporate land procurement requirements, while landowners post "Land for Development (JV 50:50)".
  - The matching engine matches landowners' development plots directly to approved developer procurement portfolios.

---

### Q3. Does a Developer also submit land proposals, or only land requirements?
- **SRS Question**: *Does a Developer also submit land proposals, or only land requirements? (Owners post "Land for Development"; the Developer role text says "submit land proposals".)*
- **Built Assumption**: **Developers submit requirements; Owners submit JV land**.
  - Landowners post properties under the "development" category.
  - Developers submit procurement requirements specifying their target Chattogram zones and square footage parameters.

---

### Q4. Is a Seller allowed to see their own uploaded images later?
- **SRS Question**: *Is a Seller allowed to see their own uploaded images later? (Rule 1 says no.)*
- **Built Assumption**: **Strict Rule 1 Enforced (Admin only)**.
  - Property images are stored securely on Cloudinary in `authenticated` mode.
  - Images are accessible exclusively to authenticated system administrators via `/api/admin/media/[key]`.
  - Zero images or preview thumbnails are rendered in public or seller dashboards.

---

### Q5. Katha, decimal (shatak), and bigha conversion factors for Chattogram?
- **SRS Question**: *Katha, decimal, and bigha conversion factors for Chattogram.*
- **Built Assumption**: **Configurable Local Metric Standards in Settings**:
  - 1 Katha = 720 sqft
  - 1 Shatak / Decimal = 435.6 sqft
  - 1 Bigha = 14,400 sqft (20 Katha)
  - 1 Sqm = 10.7639 sqft
  - All factors are centrally stored in the `settings` table and editable in `/admin/settings` without code redeployment.

---

### Q6. Should rejected registrations get an SMS?
- **SRS Question**: *Should rejected registrations get an SMS?*
- **Built Assumption**: **Yes**.
  - When an admin rejects an application, an SMS is automatically queued with the specific rejection reason using the `sms_template_account_rejected` template, maintaining full transparency with applicants.

---

### Q7. Is the ±50% price tolerance correct?
- **SRS Question**: *Is the ±50% price tolerance correct? It is very wide; it is configurable.*
- **Built Assumption**: **Fully configurable in database**.
  - Default initial value is set to 50% for price and 20% for size, but administrators can adjust these thresholds at any time from `/admin/matching/settings` or `/admin/settings`.

---

### Q8. Should buyers see offer status, or only visit and requirement status?
- **SRS Question**: *Should buyers see offer status, or only visit and requirement status?*
- **Built Assumption**: **Full status visibility**.
  - Buyers can track their requirement matching status, scheduled site visits, and the administrative negotiation status of submitted offers.

---

### Q9. Should the admin approve buyer and developer requirements before matching?
- **SRS Question**: *Should the admin approve buyer and developer requirements before matching (assumed yes)?*
- **Built Assumption**: **Yes, Admin-Governed**.
  - Requirement submissions enter a `pending` state and undergo administrative review before the matching engine evaluates them against active property listings.

---

### Q10. Is Excel export required, or is CSV enough?
- **SRS Question**: *Is Excel export required, or is CSV enough?*
- **Built Assumption**: **Standard RFC-4180 UTF-8 CSV**.
  - The `/api/export/csv` route exports standard UTF-8 CSV files with BOM markers, ensuring seamless and accurate opening in Microsoft Excel with full Bengali text rendering.

