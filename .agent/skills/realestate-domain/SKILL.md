---
name: realestate-domain
description: Use for any schema, form, listing, requirement, visit, offer, deal, visibility or status task in PropertyDesk.
---
Read docs/requirements.md sections 3, 5, 6, 8, 9, 14 first. Key facts:
Roles: buyer seller agent developer admin. Account status: pending approved rejected suspended deactivated.
Categories: land, residential_plot, commercial_plot, flat, residential_building, commercial_building, land_for_development, developer_project. Purpose: sale | development_proposal.
Property status: draft pending approved active under_negotiation sold inactive archived rejected correction_requested. Verification: not_verified pending verified failed.
IDs: PROP-n, BUY-n, DREQ-n. No visit ID.
Size: store original value+unit and size_sqft; factors in settings (katha, decimal, bigha, sqft, sqm).
Visibility (lib/visibility.ts): ALWAYS_PRIVATE = private title, owner name/mobile, alt contact, full address/block/road/sector, bottom price, percentage note, company internal info, legal docs, admin and negotiation notes, listing agent, source company, all images. ADMIN_APPROVABLE (per property public_fields list) = category/general features, general location, asking price, size, description, road width, facing, corner, condition, utilities, verification badge. Property ID always public. Public label auto-generated, e.g. "Residential Plot, 5 Katha, Agrabad".
Tables: users, agent_profiles, developer_profiles, properties, property_images, property_documents, buyer_requirements, developer_requirements, matches, match_jobs, wishlist, view_history, site_visits(+history), offers (append-only), deals(+history), notifications, sms_logs, audit_logs, settings, otp/pin fields on users. No commission, payment or inquiry tables. Soft delete (deleted_at) on business records.
