# PropertyDesk — Route Inventory & Screen Mapping

Total Screens: 87 (Screens 0–86 per `docs/stitch-prompt.md` and `docs/REVIEW.md`)
Status: Screen 1 (Home) is **done**, all other screens have tiny responsive stubs bound to their respective role shells (`PublicShell` or `DashboardShell`).

| # | Route | Screen Title | Stitch Folder | Role / Shell | Status |
|---|---|---|---|---|---|
| 0 | `/ui-states/design-system` | Design System Sheet | `propertydesk_design_system_sheet` | public | stub |
| 1 | `/` | Public Home | `propertydesk_home` | public | done |
| 2 | `/properties` | Browse Properties | `propertydesk_browse_properties` | public | stub |
| 3 | `/properties/[id]` | Public Property Details | `propertydesk_public_property_details` | public | stub |
| 4 | `/post-property` | Post a Property Guide | `propertydesk_post_a_property_guide` | public | stub |
| 5 | `/post-requirement` | Buyer Requirement Guide | `propertydesk_buyer_requirement_guide` | public | stub |
| 6 | `/developers` | Developer Land Development Guide | `propertydesk_developer_land_development` | public | stub |
| 7 | `/about` | About Us | `propertydesk_about_us` | public | stub |
| 8 | `/contact` | Contact Us | `propertydesk_contact_us` | public | stub |
| 9 | `/privacy` | Privacy Policy | `propertydesk_privacy_policy` | public | stub |
| 10 | `/terms` | Terms and Conditions | `propertydesk_terms_conditions` | public | stub |
| 11 | `/register` | Choose Account Type | `propertydesk_choose_account_type` | public | stub |
| 12 | `/register/[role]` | Register as Buyer / Seller | `propertydesk_register_as_buyer_seller` | public | stub |
| 13 | `/register/agent` | Register as Agent | `propertydesk_register_as_agent` | public | stub |
| 14 | `/register/developer` | Register as Developer | `propertydesk_register_as_developer` | public | stub |
| 15 | `/register/submitted` | Registration Submitted | `propertydesk_registration_submitted` | public | stub |
| 16 | `/login` | Portal Login PIN Variants | `propertydesk_portal_login_pin_variants` | public | stub |
| 17 | `/resend-pin` | Resend / Forgot PIN | `propertydesk_resend_forgot_pin` | public | stub |
| 18 | `/change-pin` | Change PIN | `propertydesk_change_pin` | public | stub |
| 19 | `/account-status` | Account Status Audit Hold | `propertydesk_account_status_audit_hold` | public | stub |
| 20 | `/ui-states/empty-states` | Empty States | `propertydesk_empty_states` | public | stub |
| 21 | `/ui-states/loading-skeletons` | Loading Skeletons | `propertydesk_loading_skeletons` | public | stub |
| 22 | `/ui-states/error-success-alerts` | Error & Success Alerts | `propertydesk_error_success_alerts` | public | stub |
| 23 | `/ui-states/confirmation-dialogs` | Confirmation Dialogs | `propertydesk_confirmation_dialogs` | public | stub |
| 24 | `/ui-states/rejection-reason-modal` | Rejection Reason Modal | `propertydesk_rejection_reason_modal` | public | stub |
| 25 | `/ui-states/access-denied` | Access Denied | `propertydesk_access_denied` | public | stub |
| 26 | `/ui-states/page-not-found` | Page Not Found / Server Error | `propertydesk_page_not_found_server_error` | public | stub |
| 27 | `/ui-states/session-expired` | Session Expired | `propertydesk_session_expired` | public | stub |
| 28 | `/buyer` | Buyer Overview | `propertydesk_buyer_overview` | buyer | stub |
| 29 | `/buyer/search` | Buyer Search Properties | `propertydesk_search_properties` | buyer | stub |
| 30 | `/buyer/requirements` | Buyer My Requirements | `propertydesk_my_requirements` | buyer | stub |
| 31 | `/buyer/requirements/new` | Create / Edit Requirement | `propertydesk_create_edit_requirement` | buyer | stub |
| 32 | `/buyer/requirements/[id]` | Requirement Details | `propertydesk_requirement_details` | buyer | stub |
| 33 | `/buyer/matches` | Matched Properties | `propertydesk_matched_properties` | buyer | stub |
| 34 | `/buyer/wishlist` | Buyer Wishlist | `propertydesk_wishlist` | buyer | stub |
| 35 | `/buyer/recent` | Recently Viewed | `propertydesk_recently_viewed` | buyer | stub |
| 36 | `/buyer/visits` | Buyer Site Visits | `propertydesk_site_visits` | buyer | stub |
| 37 | `/buyer/notifications` | Notifications | `propertydesk_notifications` | buyer | stub |
| 38 | `/buyer/profile` | Profile Settings | `propertydesk_profile_settings` | buyer | stub |
| 39 | `/seller` | Seller Overview | `propertydesk_seller_overview` | seller | stub |
| 40 | `/seller/properties` | Seller My Properties | `propertydesk_my_properties` | seller | stub |
| 41 | `/seller/post` | Post Property Category & Purpose | `propertydesk_post_property_category_purpose` | seller | stub |
| 42 | `/seller/post/land` | Post Property Land Plot Form | `propertydesk_post_property_land_plot_form` | seller | stub |
| 43 | `/seller/post/apartment` | Post Property Flat Apartment Form | `propertydesk_post_property_flat_apartment_form` | seller | stub |
| 44 | `/seller/post/building` | Post Property Building Form | `propertydesk_post_property_building_form` | seller | stub |
| 45 | `/seller/post/development` | Post Property Land for Development Form | `propertydesk_post_property_land_for_development_form` | seller | stub |
| 46 | `/seller/properties/[id]` | Property Details Approval Status | `propertydesk_property_details_approval_status` | seller | stub |
| 47 | `/seller/properties/[id]/correction` | Request Correction | `propertydesk_request_correction` | seller | stub |
| 48 | `/agent` | Agent Overview | `propertydesk_agent_overview` | agent | stub |
| 49 | `/agent/listings` | Agent My Listings | `propertydesk_my_listings` | agent | stub |
| 50 | `/agent/submit` | Agent Submit Property | `propertydesk_submit_property` | agent | stub |
| 51 | `/agent/listings/[id]` | Agent Listing Details & Status | `propertydesk_listing_details_status` | agent | stub |
| 52 | `/agent/matches` | Matches on My Listings | `propertydesk_matches_on_my_listings` | agent | stub |
| 53 | `/agent/visits` | Assigned Site Visits | `propertydesk_assigned_site_visits` | agent | stub |
| 54 | `/developer` | Developer Overview | `propertydesk_developer_overview` | developer | stub |
| 55 | `/developer/profile` | Developer Profile | `propertydesk_developer_profile` | developer | stub |
| 56 | `/developer/requirements` | Developer Land Requirements | `propertydesk_land_requirements` | developer | stub |
| 57 | `/developer/requirements/new` | Create / Edit Land Requirement | `propertydesk_create_edit_land_requirement` | developer | stub |
| 58 | `/developer/matches` | Matched Land | `propertydesk_matched_land` | developer | stub |
| 59 | `/developer/progress` | Developer Progress Tracker | `propertydesk_progress_tracker` | developer | stub |
| 60 | `/admin` | Admin Overview | `propertydesk_admin_overview` | admin | stub |
| 61 | `/admin/approvals` | Registration Approvals | `propertydesk_registration_approvals` | admin | stub |
| 62 | `/admin/users` | User Management | `propertydesk_user_management` | admin | stub |
| 63 | `/admin/users/[id]` | User Detail Dossier | `propertydesk_user_detail` | admin | stub |
| 64 | `/admin/properties` | Property Management | `propertydesk_property_management` | admin | stub |
| 65 | `/admin/properties/[id]/review` | Property Review & Approval | `propertydesk_property_review_approval` | admin | stub |
| 66 | `/admin/media` | Image & Document Manager | `propertydesk_image_document_manager` | admin | stub |
| 67 | `/admin/requirements/buyer` | Buyer Requirements Management | `propertydesk_buyer_requirements_management` | admin | stub |
| 68 | `/admin/requirements/developer` | Developer Requirements Management | `propertydesk_developer_requirements_management` | admin | stub |
| 69 | `/admin/matching` | Matching Center | `propertydesk_matching_center` | admin | stub |
| 70 | `/admin/matching/review` | Match Review | `propertydesk_match_review` | admin | stub |
| 71 | `/admin/matching/manual` | Manual Match | `propertydesk_manual_match` | admin | stub |
| 72 | `/admin/matching/settings` | Matching Settings | `propertydesk_matching_settings` | admin | stub |
| 73 | `/admin/visits` | Site Visits Management | `propertydesk_site_visits_management` | admin | stub |
| 74 | `/admin/offers` | Offers & Negotiations | `propertydesk_offers_negotiations` | admin | stub |
| 75 | `/admin/deals` | Deals Pipeline | `propertydesk_deals_pipeline` | admin | stub |
| 76 | `/admin/deals/[id]` | Deal Detail Dossier | `propertydesk_deal_detail_dossier` | admin | stub |
| 77 | `/admin/agents` | Agents & Companies Management | `propertydesk_agents_companies_management` | admin | stub |
| 78 | `/admin/sms/settings` | SMS Event Settings | `propertydesk_sms_event_settings` | admin | stub |
| 79 | `/admin/sms/logs` | SMS Logs | `propertydesk_sms_logs` | admin | stub |
| 80 | `/admin/notifications` | Notification Center | `propertydesk_notification_center` | admin | stub |
| 81 | `/admin/reports` | Reports Hub | `propertydesk_reports_hub` | admin | stub |
| 82 | `/admin/reports/[id]` | Report Detail | `propertydesk_report_detail` | admin | stub |
| 83 | `/admin/audit` | Audit Logs | `propertydesk_audit_logs` | admin | stub |
| 84 | `/admin/roles` | Roles & Permissions | `propertydesk_roles_permissions` | admin | stub |
| 85 | `/admin/settings` | System Settings | `propertydesk_system_settings` | admin | stub |
| 86 | `/admin/trash` | Trash & Restore | `propertydesk_trash_restore` | admin | stub |

## Extra & Alias Routes

| Ref | Route | Description | Target Shell | Status |
|---|---|---|---|---|
| UI-Hub | `/ui-states` | UI States & Dialogs Demo Gallery | public | stub |
| 15-alt | `/register/pending` | Registration Pending Review | public | stub |
| 37-seller | `/seller/notifications` | Seller Notifications | seller | stub |
| 38-seller | `/seller/profile` | Seller Profile Settings | seller | stub |
| 37-agent | `/agent/notifications` | Agent Notifications | agent | stub |
| 38-agent | `/agent/profile` | Agent Profile Settings | agent | stub |
| 4-alias | `/post` | Post Property Guide | public | stub |
| 5-alias | `/buyer-guide` | Buyer Requirement Guide | public | stub |
| 6-alias | `/developer-guide` | Developer Guide | public | stub |
