# PropertyDesk Client Delivery Demo Accounts

> [!WARNING]
> **REMOVE BEFORE REAL LAUNCH**: These demo accounts and seeded sample listings exist strictly for client review, QA testing, and initial demonstration.
> Before deploying or launching the live production platform for real public users, execute the clean removal command:
> ```bash
> node scripts/demo-users.mjs remove
> ```
> This command safely soft-deletes all demo user records, properties, requirements, visits, and wishlist items, and permanently purges demo sessions, audit entries, and SMS logs from Cloudflare D1 without touching real administrators or authentic client data.

---

## 1. Demo Credentials Table

| Role | Display Name | Mobile (Login Form) | Canonical Mobile | Password | Target Dashboard | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Buyer** | Demo Buyer | `01711000001` | `+8801711000001` | `BUYER1` | `/buyer` | Approved & Active |
| **Seller** | Demo Seller | `01711000002` | `+8801711000002` | `SELLR1` | `/seller` | Approved & Active |
| **Agent** | Demo Agent | `01711000003` | `+8801711000003` | `AGENT1` | `/agent` | Approved & Active |
| **Developer** | Demo Developer | `01711000004` | `+8801711000004` | `DEVLP1` | `/developer` | Approved & Active |
| **Demo Admin** | Demo Admin | `01711000009` | `+8801711000009` | `ADMIN9` | `/admin` | Approved & Active (Read-Only Demo Guard, Auto-expires in 30 days) |

> [!IMPORTANT]
> **Demo Admin Security Restrictions (`is_demo = 1`)**:
> The Temporary Demo Admin account allows inspecting all administrative consoles and overview dashboards, but is strictly restricted by read-only server-side guards:
> - Cannot modify system settings, tolerances, unit conversions, or contact channels (throws `"demo account: read-only"`).
> - Cannot modify SMS Gateway parameters, API keys, or test SMS broadcasts.
> - Cannot export system CSV reports (`/api/export/csv` returns HTTP 403 Forbidden).
> - Cannot edit, suspend, reactivate, or alter roles for other administrators or system users.
> - Cannot approve or reject pending account registrations.
> - Auto-expires in 30 days (`pin_expires_at` = 30 days, not 10 years).
>
> **Removal**: Run `node scripts/demo-users.mjs remove` at any time to immediately revoke, soft-delete, and purge the demo admin along with all demo users and data.

---

## 2. Seeded Demonstration Data

All records are scoped with identifiers in the `01711000001-01711000009` range and listing IDs prefixed with `DEMO-USER-`:

### A. Seller (`01711000002` / `SELLR1`)
- **Approved Plot**: 5 Katha Residential Plot in South Khulshi (`PROP-9001` / `DEMO-USER-PROP-PLOT`). Asking price: ৳2,50,00,000. Status: `active`.
- **Approved Flat**: 1,650 sqft 3-Bed Apartment in Nasirabad Housing Society (`PROP-9002` / `DEMO-USER-PROP-FLAT`). Asking price: ৳1,40,00,000. Status: `active`.
- **Pending Review Plot**: 10 Katha Commercial Plot in Agrabad Commercial Area (`PROP-9003` / `DEMO-USER-PROP-PENDING`). Asking price: ৳6,00,00,000. Status: `pending_review`.

### B. Buyer (`01711000001` / `BUYER1`)
- **Active Requirement**: Residential Plot in Khulshi / Nasirabad, 4–6 Katha, budget ৳2.00 Cr – ৳3.00 Cr (`REQ-B-9001` / `DEMO-USER-REQ-BUYER`). Status: `active`.
- **Approved Match**: High-confidence match (score 95%) with the Seller's 5 Katha Khulshi plot (`DEMO-USER-MATCH-1`). Visible in `/buyer/matches`.
- **Wishlist**: Saved Seller's 1,650 sqft Nasirabad flat (`DEMO-USER-WISH-1`). Visible in `/buyer/wishlist`.
- **Scheduled Visit**: Confirmed site visit for the Khulshi plot on 15 Nov 2026, 11:00 AM (`DEMO-USER-VISIT-1`). Visible in `/buyer/visits`.

### C. Agent (`01711000003` / `AGENT1`)
- **Profile**: Licensed partner broker (`AGT-DEMO-003`, PropertyDesk Partner Brokerage, 5 years experience).
- **Approved Listing**: 1,800 sqft Luxury Apartment in GEC Circle (`PROP-9004` / `DEMO-USER-PROP-AGENT`). Asking price: ৳1,65,00,000. Status: `active`. Visible in `/agent/listings`.

### D. Developer (`01711000004` / `DEVLP1`)
- **Profile**: Institutional Joint Venture & Commercial Developer in Chattogram Metro (Chattogram Metro Builders Ltd., 12 years experience).
- **Development Requirement**: 10–25 Katha Joint Venture development land in Panchlaish, Khulshi, or Agrabad (`DREQ-9001` / `DEMO-USER-REQ-DEV`). Status: `active`. Visible in `/developer/requirements`.

---

## 3. Operational Scripts

### To Create or Reset Demo Accounts
```bash
node scripts/demo-users.mjs create
```
- Re-running is 100% idempotent: resets passwords, verifies schema integrity, updates records, and re-validates live authentication.

### To Cleanly Remove Demo Data
```bash
node scripts/demo-users.mjs remove
```
- Soft-deletes demo users, properties, requirements, visits, wishlist, and matches (`deleted_at = <timestamp>`).
- Permanently purges demo sessions, audit entries, and SMS logs.
- Outputs before and after counts for audit compliance.

