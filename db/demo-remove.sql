-- LOCAL DEMO ONLY - NEVER APPLY TO PRODUCTION
-- Cleanly remove all demo data records where ID starts with demo_ or references demo_ records

DELETE FROM deal_status_history WHERE deal_id LIKE 'demo_%' OR id LIKE 'demo_%';
DELETE FROM deals WHERE id LIKE 'demo_%' OR property_id LIKE 'demo_%';
DELETE FROM offers WHERE id LIKE 'demo_%' OR property_id LIKE 'demo_%';
DELETE FROM visit_status_history WHERE visit_id LIKE 'demo_%' OR id LIKE 'demo_%';
DELETE FROM visits WHERE id LIKE 'demo_%' OR property_id LIKE 'demo_%';
DELETE FROM match_jobs WHERE id LIKE 'demo_%' OR record_id LIKE 'demo_%';
DELETE FROM matches WHERE id LIKE 'demo_%' OR property_id LIKE 'demo_%' OR requirement_id LIKE 'demo_%';
DELETE FROM buyer_requirements WHERE id LIKE 'demo_%';
DELETE FROM developer_requirements WHERE id LIKE 'demo_%';
DELETE FROM property_field_values WHERE id LIKE 'demo_%' OR property_id LIKE 'demo_%';
DELETE FROM property_images WHERE id LIKE 'demo_%' OR property_id LIKE 'demo_%';
DELETE FROM property_documents WHERE id LIKE 'demo_%' OR property_id LIKE 'demo_%';
DELETE FROM wishlist WHERE id LIKE 'demo_%' OR property_id LIKE 'demo_%' OR user_id LIKE 'demo_%';
DELETE FROM view_history WHERE id LIKE 'demo_%' OR property_id LIKE 'demo_%' OR user_id LIKE 'demo_%';
DELETE FROM properties WHERE id LIKE 'demo_%';
DELETE FROM developer_profiles WHERE id LIKE 'demo_%' OR user_id LIKE 'demo_%';
DELETE FROM agent_profiles WHERE id LIKE 'demo_%' OR user_id LIKE 'demo_%';
DELETE FROM notifications WHERE id LIKE 'demo_%' OR user_id LIKE 'demo_%';
DELETE FROM sms_logs WHERE id LIKE 'demo_%';
DELETE FROM audit_logs WHERE id LIKE 'demo_%' OR user_id LIKE 'demo_%';
DELETE FROM users WHERE id LIKE 'demo_%';
