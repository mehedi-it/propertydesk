# PropertyDesk — Design Review Audit (design/ vs docs/stitch-prompt.md)

## 1. Inventory & Screen Mapping (87 Folders)
| # | Folder | Role | # | Folder | Role |
|---|---|---|---|---|---|
| 0 | `propertydesk_design_system_sheet` | System | 44 | `propertydesk_post_property_building_form` | Seller |
| 1 | `propertydesk_home` | Public | 45 | `propertydesk_post_property_land_for_development_form` | Seller |
| 2 | `propertydesk_browse_properties` | Public | 46 | `propertydesk_property_details_approval_status` | Seller |
| 3 | `propertydesk_public_property_details` | Public | 47 | `propertydesk_request_correction` | Seller |
| 4 | `propertydesk_post_a_property_guide` | Public | 48 | `propertydesk_agent_overview` | Agent |
| 5 | `propertydesk_buyer_requirement_guide` | Public | 49 | `propertydesk_my_listings` | Agent |
| 6 | `propertydesk_developer_land_development` | Public | 50 | `propertydesk_submit_property` | Agent |
| 7 | `propertydesk_about_us` | Public | 51 | `propertydesk_listing_details_status` | Agent |
| 8 | `propertydesk_contact_us` | Public | 52 | `propertydesk_matches_on_my_listings` | Agent |
| 9 | `propertydesk_privacy_policy` | Public | 53 | `propertydesk_assigned_site_visits` | Agent |
| 10 | `propertydesk_terms_conditions` | Public | 54 | `propertydesk_developer_overview` | Developer |
| 11 | `propertydesk_choose_account_type` | Auth | 55 | `propertydesk_developer_profile` | Developer |
| 12 | `propertydesk_register_as_buyer_seller` | Auth | 56 | `propertydesk_land_requirements` | Developer |
| 13 | `propertydesk_register_as_agent` | Auth | 57 | `propertydesk_create_edit_land_requirement` | Developer |
| 14 | `propertydesk_register_as_developer` | Auth | 58 | `propertydesk_matched_land` | Developer |
| 15 | `propertydesk_registration_submitted` | Auth | 59 | `propertydesk_progress_tracker` | Developer |
| 16 | `propertydesk_portal_login_pin_variants` | Auth | 60 | `propertydesk_admin_overview` | Admin |
| 17 | `propertydesk_resend_forgot_pin` | Auth | 61 | `propertydesk_registration_approvals` | Admin |
| 18 | `propertydesk_change_pin` | Shared | 62 | `propertydesk_user_management` | Admin |
| 19 | `propertydesk_account_status_audit_hold` | Auth/Shared | 63 | `propertydesk_user_detail` | Admin |
| 20 | `propertydesk_empty_states` | System | 64 | `propertydesk_property_management` | Admin |
| 21 | `propertydesk_loading_skeletons` | System | 65 | `propertydesk_property_review_approval` | Admin |
| 22 | `propertydesk_error_success_alerts` | System | 66 | `propertydesk_image_document_manager` | Admin |
| 23 | `propertydesk_confirmation_dialogs` | System | 67 | `propertydesk_buyer_requirements_management` | Admin |
| 24 | `propertydesk_rejection_reason_modal` | System | 68 | `propertydesk_developer_requirements_management` | Admin |
| 25 | `propertydesk_access_denied` | System | 69 | `propertydesk_matching_center` | Admin |
| 26 | `propertydesk_page_not_found_server_error` | System | 70 | `propertydesk_match_review` | Admin |
| 27 | `propertydesk_session_expired` | System | 71 | `propertydesk_manual_match` | Admin |
| 28 | `propertydesk_buyer_overview` | Buyer | 72 | `propertydesk_matching_settings` | Admin |
| 29 | `propertydesk_search_properties` | Buyer | 73 | `propertydesk_site_visits_management` | Admin |
| 30 | `propertydesk_my_requirements` | Buyer | 74 | `propertydesk_offers_negotiations` | Admin |
| 31 | `propertydesk_create_edit_requirement` | Buyer | 75 | `propertydesk_deals_pipeline` | Admin |
| 32 | `propertydesk_requirement_details` | Buyer | 76 | `propertydesk_deal_detail_dossier` | Admin |
| 33 | `propertydesk_matched_properties` | Buyer | 77 | `propertydesk_agents_companies_management` | Admin |
| 34 | `propertydesk_wishlist` | Buyer | 78 | `propertydesk_sms_event_settings` | Admin |
| 35 | `propertydesk_recently_viewed` | Buyer | 79 | `propertydesk_sms_logs` | Admin |
| 36 | `propertydesk_site_visits` | Buyer | 80 | `propertydesk_notification_center` | Admin |
| 37 | `propertydesk_notifications` | Shared | 81 | `propertydesk_reports_hub` | Admin |
| 38 | `propertydesk_profile_settings` | Shared | 82 | `propertydesk_report_detail` | Admin |
| 39 | `propertydesk_seller_overview` | Seller | 83 | `propertydesk_audit_logs` | Admin |
| 40 | `propertydesk_my_properties` | Seller | 84 | `propertydesk_roles_permissions` | Admin |
| 41 | `propertydesk_post_property_category_purpose` | Seller/Agent | 85 | `propertydesk_system_settings` | Admin |
| 42 | `propertydesk_post_property_land_plot_form` | Seller | 86 | `propertydesk_trash_restore` | Admin |
| 43 | `propertydesk_post_property_flat_apartment_form` | Seller | — | `propertydesk_institutional_real_estate_exchange` | Token Spec |

- **Missing Screens**: 0 missing from the primary 1–86 prompt set. Screen 47b (`Developer Project form`) was deliberately omitted pending client field specifications per prompt notes.

## 2. Design Tokens Actually Used
- **Colors**: Primary Navy `#0F2A4A`, Surface Container `#00152F`, Secondary Amber `#FEBB2B` / `#F2B01E`, Secondary Container `#7D5800`, Surface `#FFFFFF`, Page Background `#F8F9FF` / `#F4F6F9`, Borders `#DAE3F4` / `#E3E7ED`, On-Surface Text `#131C28`. Status: Success Green `#1E8E5A`, Danger `#BA1A1A` / `#D64545`, Warning `#FEBB2B` / `#E39B1B`, Info Blue `#2F6FDE` / `#B0C8F0`.
- **Fonts**: `Inter` (English text, numbers, labels), `Noto Sans Bengali` (Bangla headings & body), Material Symbols (icons).
- **Radius & Spacing**: 8px (`rounded-lg`) cards & dialogs; 6px (`rounded`) inputs & buttons; 9999px (`rounded-full`) badges; 8px grid (`p-2`, `p-4`, `p-6`, `gap-4`).
- **Proposed Tailwind Theme**:
  ```ts
  colors: {
    brand: { navy: '#0F2A4A', dark: '#00152F', yellow: '#FEBB2B', gold: '#F2B01E' },
    surface: { DEFAULT: '#FFFFFF', page: '#F8F9FF', border: '#DAE3F4', text: '#131C28', muted: '#74777F' },
    status: { success: '#1E8E5A', danger: '#BA1A1A', warning: '#FEBB2B', info: '#2F6FDE' }
  }
  ```

## 3. Repeated Blocks & Shared Components
- **`PublicHeader` & `PublicFooter`**: Used in screens 1–10. Includes logo, nav links, Bangla/EN switcher, auth links, Chattogram footer details.
- **`DashboardSidebar` (Role-based)**: Used in 28–38 (Buyer), 39–47 (Seller), 48–53 (Agent), 54–59 (Developer), 60–86 (Admin). Navy `#0F2A4A`.
- **`DashboardTopbar`**: Language toggle (`বাংলা | EN`), notifications bell with badge, user menu with account status pill, Logout, Change PIN.
- **`PropertyCardTextOnly`**: Zero images, category color stripe, Property ID (`PROP-1024`), auto-label, size, price, "Negotiable" chip, Verified badge. Used in screens 1, 2, 29, 33, 34, 35, 52, 58, 65.
- **`DataTable`**: Search bar, role/status/category filters, sortable column headers, pagination controls, action dropdowns. Used across 31 screens.
- **`StatusBadge`**: Semantic badges for Account, Property, Verification, Match (Exact/Partial), Visit, Deal stages. Used across 50+ screens.
- **`StatCard`**: Dashboard KPI cards with icon, Bangla/English title, metric, change indicator. Used in 28, 39, 48, 54, 60, 79, 81.
- **Form Controls**: `BdtCurrencyInput` (৳ digit grouping), `SizeUnitSelector` (কাঠা/শতাংশ/বিঘা/sq ft), `LocationSelector`, `LockBadge` (admin-only fields).
- **Modals & Dialogs**: `RejectionReasonModal` (24, 61, 65), `ConfirmationDialog` (23, 72, 84, 86), `RequestVisitModal` (3, 29, 33, 36).

## 4. Hard Rule Violations in Design HTML
- **Property Images Outside Admin (Hard Rule 1)**: External image URLs (`lh3.googleusercontent.com`) embedded in `propertydesk_post_property_flat_apartment_form`, `propertydesk_about_us`, `propertydesk_contact_us`, and `propertydesk_register_as_buyer_seller`. Must be replaced with SVG icons/gradients.
- **Public Title vs Auto-Label (Hard Rule 2)**: `propertydesk_browse_properties` displayed custom marketing headlines (e.g. "খুলশী এইচ/এস লাক্সারি অ্যাপার্টমেন্ট") instead of strictly generated labels (`[Category], [Size] [Unit], [Area]`).
- **Owner Phone / Full Address (Hard Rule 3)**: COMPLIANT. Public and buyer screens strictly hide owner info and show privacy banners.
- **Inquiry Module (Hard Rule 4)**: `propertydesk_contact_us` references "Direct Inquiry Portal", and `propertydesk_public_property_details` includes "INQUIRY SIDEBAR" commentary. Must be plain contact & visit request only.
- **Visit ID (Hard Rule 4)**: `propertydesk_confirmation_dialogs` displays `VISIT #SV-502`. Must be removed; visits are tracked solely by Property ID, date, and user.
- **Commission Calculations & Ledgers (Hard Rule 4)**: `propertydesk_choose_account_type` references "Verified Commission Track", and `propertydesk_listing_details_status` (Agent) includes a "Commission Ledger" block. Must be purged; percentage notes are admin-only text.
- **Registration OTP Step**: COMPLIANT. Screens 12 and 15 strictly follow the zero-OTP policy and wait for admin approval + SMS PIN.
- **Buyer Creating Offers**: COMPLIANT. Buyers only have "Request Site Visit" and "Save to Wishlist"; offers are managed by admin/agents.

## 5. Code Issues & Conversion Requirements
- **CDN Scripts**: All 87 files import `https://cdn.tailwindcss.com` and Google Fonts via CDN. Must be migrated to Tailwind CSS PostCSS and local/Next fonts.
- **Inline Scripts**: 150 raw DOM `<script>` tags for modals/tabs. Must be replaced with React state and standard UI primitives.
- **Mock Data**: Hardcoded Bangladeshi data must be extracted into seed fixtures and D1 models.
- **Accessibility**: Missing form `label` / `for` associations and aria roles on custom dropdowns/drawers.

## 6. Route Map & Navigation Proposal (`lib/nav.ts`)
- **Public**: `/`, `/properties`, `/properties/[id]`, `/post-guide`, `/requirement-guide`, `/developer-guide`, `/about`, `/contact`, `/privacy`, `/terms`
- **Auth**: `/login`, `/register`, `/register/[role]`, `/register/pending`, `/resend-pin`, `/account-status`
- **Buyer (`/buyer/*`)**: `overview`, `search`, `requirements`, `requirements/new`, `requirements/[id]`, `matches`, `wishlist`, `recent`, `visits`, `notifications`, `profile`
- **Seller (`/seller/*`)**: `overview`, `properties`, `post`, `properties/[id]`, `properties/[id]/correction`, `notifications`, `profile`
- **Agent (`/agent/*`)**: `overview`, `listings`, `submit`, `listings/[id]`, `matches`, `visits`, `notifications`, `profile`
- **Developer (`/developer/*`)**: `overview`, `requirements`, `requirements/new`, `matches`, `progress`, `profile`
- **Admin (`/admin/*`)**: `overview`, `approvals/registrations`, `users`, `users/[id]`, `properties`, `properties/[id]/review`, `media`, `requirements/buyer`, `requirements/developer`, `matching`, `matching/manual`, `matching/settings`, `visits`, `offers`, `deals`, `agents`, `sms/settings`, `sms/logs`, `notifications`, `reports`, `audit`, `roles`, `settings`, `trash`

