# PropertyDesk — Automated Smoke Test Report

Date: 2026-11-03T15:36:40.897Z  
Target: `http://localhost:3000`  
Total Routes Tested: 110  
Passed: 110  
Failed: 0  

## Summary of Verification Rules
1. **Zero HTTP 500 / Application Errors**: Verified across every public and authenticated route.
2. **Strict Privacy Leak Prevention**: Zero occurrences of `PRIVATE-` data or markers on any public or client screens.
3. **Property Image Isolation**: Zero `<img>` tags outside admin management pages.
4. **Role Isolation & Access Control**: Verified that roles are strictly blocked and redirected away from dashboards belonging to other roles.

---

## Detailed Route Results

| Status | Route | Role Tested | HTTP Status | Issues Detected |
|---|---|---|---|---|
| PASS | `/` | public | 200 | None |
| PASS | `/properties` | public | 200 | None |
| PASS | `/properties/PROP-1001` | public | 200 | None |
| PASS | `/properties/PROP-1002` | public | 200 | None |
| PASS | `/post-property` | public | 200 | None |
| PASS | `/post-requirement` | public | 200 | None |
| PASS | `/developers` | public | 200 | None |
| PASS | `/about` | public | 200 | None |
| PASS | `/contact` | public | 200 | None |
| PASS | `/privacy` | public | 200 | None |
| PASS | `/terms` | public | 200 | None |
| PASS | `/register` | public | 200 | None |
| PASS | `/register/buyer` | public | 200 | None |
| PASS | `/register/seller` | public | 200 | None |
| PASS | `/register/agent` | public | 200 | None |
| PASS | `/register/developer` | public | 200 | None |
| PASS | `/register/submitted` | public | 200 | None |
| PASS | `/register/pending` | public | 200 | None |
| PASS | `/login` | public | 200 | None |
| PASS | `/resend-pin` | public | 200 | None |
| PASS | `/change-pin` | public | 200 | None |
| PASS | `/account-status` | public | 200 | None |
| PASS | `/ui-states` | public | 200 | None |
| PASS | `/ui-states/design-system` | public | 200 | None |
| PASS | `/ui-states/empty-states` | public | 200 | None |
| PASS | `/ui-states/loading-skeletons` | public | 200 | None |
| PASS | `/ui-states/error-success-alerts` | public | 200 | None |
| PASS | `/ui-states/confirmation-dialogs` | public | 200 | None |
| PASS | `/ui-states/rejection-reason-modal` | public | 200 | None |
| PASS | `/ui-states/access-denied` | public | 200 | None |
| PASS | `/ui-states/page-not-found` | public | 200 | None |
| PASS | `/ui-states/session-expired` | public | 200 | None |
| PASS | `/post` | public | 307 -> /post-property | None |
| PASS | `/buyer-guide` | public | 200 | None |
| PASS | `/developer-guide` | public | 200 | None |
| PASS | `/api/health` | public | 200 | None |
| PASS | `/buyer` | buyer | 200 | None |
| PASS | `/buyer/search` | buyer | 200 | None |
| PASS | `/buyer/requirements` | buyer | 200 | None |
| PASS | `/buyer/requirements/new` | buyer | 200 | None |
| PASS | `/buyer/requirements/REQ-B-502` | buyer | 200 | None |
| PASS | `/buyer/matches` | buyer | 200 | None |
| PASS | `/buyer/wishlist` | buyer | 200 | None |
| PASS | `/buyer/recent` | buyer | 200 | None |
| PASS | `/buyer/visits` | buyer | 200 | None |
| PASS | `/buyer/notifications` | buyer | 200 | None |
| PASS | `/buyer/profile` | buyer | 200 | None |
| PASS | `/seller` | seller | 200 | None |
| PASS | `/seller/properties` | seller | 200 | None |
| PASS | `/seller/post` | seller | 200 | None |
| PASS | `/seller/post/land` | seller | 200 | None |
| PASS | `/seller/post/apartment` | seller | 200 | None |
| PASS | `/seller/post/building` | seller | 200 | None |
| PASS | `/seller/post/development` | seller | 200 | None |
| PASS | `/seller/properties/prop_demo_1002` | seller | 200 | None |
| PASS | `/seller/properties/prop_demo_1002/correction` | seller | 200 | None |
| PASS | `/seller/notifications` | seller | 200 | None |
| PASS | `/seller/profile` | seller | 200 | None |
| PASS | `/agent` | agent | 200 | None |
| PASS | `/agent/listings` | agent | 200 | None |
| PASS | `/agent/submit` | agent | 200 | None |
| PASS | `/agent/listings/prop_demo_1003` | agent | 200 | None |
| PASS | `/agent/matches` | agent | 200 | None |
| PASS | `/agent/visits` | agent | 200 | None |
| PASS | `/agent/notifications` | agent | 200 | None |
| PASS | `/agent/profile` | agent | 200 | None |
| PASS | `/developer` | developer | 200 | None |
| PASS | `/developer/profile` | developer | 200 | None |
| PASS | `/developer/requirements` | developer | 200 | None |
| PASS | `/developer/requirements/new` | developer | 200 | None |
| PASS | `/developer/matches` | developer | 200 | None |
| PASS | `/developer/progress` | developer | 200 | None |
| PASS | `/admin` | admin | 200 | None |
| PASS | `/admin/approvals` | admin | 200 | None |
| PASS | `/admin/users` | admin | 200 | None |
| PASS | `/admin/users/usr_buyer_1` | admin | 200 | None |
| PASS | `/admin/properties` | admin | 200 | None |
| PASS | `/admin/properties/prop_demo_1001/review` | admin | 200 | None |
| PASS | `/admin/media` | admin | 200 | None |
| PASS | `/admin/requirements/buyer` | admin | 200 | None |
| PASS | `/admin/requirements/developer` | admin | 200 | None |
| PASS | `/admin/matching` | admin | 200 | None |
| PASS | `/admin/matching/review` | admin | 200 | None |
| PASS | `/admin/matching/manual` | admin | 200 | None |
| PASS | `/admin/matching/settings` | admin | 200 | None |
| PASS | `/admin/visits` | admin | 200 | None |
| PASS | `/admin/offers` | admin | 200 | None |
| PASS | `/admin/deals` | admin | 200 | None |
| PASS | `/admin/deals/deal_demo_1` | admin | 200 | None |
| PASS | `/admin/agents` | admin | 200 | None |
| PASS | `/admin/sms/settings` | admin | 200 | None |
| PASS | `/admin/sms/gateway` | admin | 200 | None |
| PASS | `/admin/sms/logs` | admin | 200 | None |
| PASS | `/admin/notifications` | admin | 200 | None |
| PASS | `/admin/reports` | admin | 200 | None |
| PASS | `/admin/reports/properties` | admin | 200 | None |
| PASS | `/admin/audit` | admin | 200 | None |
| PASS | `/admin/roles` | admin | 200 | None |
| PASS | `/admin/settings` | admin | 200 | None |
| PASS | `/admin/content` | admin | 200 | None |
| PASS | `/admin/system` | admin | 200 | None |
| PASS | `/admin/trash` | admin | 200 | None |
| PASS | `/admin` | buyer | 307 -> /ui-states/access-denied | None |
| PASS | `/seller` | buyer | 307 -> /ui-states/access-denied | None |
| PASS | `/agent` | buyer | 307 -> /ui-states/access-denied | None |
| PASS | `/developer` | buyer | 307 -> /ui-states/access-denied | None |
| PASS | `/admin` | seller | 307 -> /ui-states/access-denied | None |
| PASS | `/buyer` | seller | 307 -> /ui-states/access-denied | None |
| PASS | `/admin` | agent | 307 -> /ui-states/access-denied | None |
| PASS | `/admin` | developer | 307 -> /ui-states/access-denied | None |
