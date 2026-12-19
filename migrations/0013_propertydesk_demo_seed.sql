-- Ensure prerequisite foreign-key rows exist (categories, areas, agent_companies)
INSERT OR IGNORE INTO categories (id, name_en, name_bn, description, sort_order, is_active, created_at, updated_at) VALUES
  ('land', 'Land', '???', 'General raw land and agricultural plots', 1, 0, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('residential-plot', 'Residential Plot', '?????? ????', 'Residential plotted land ready for construction', 2, 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('commercial-plot', 'Commercial Plot', '????????? ????', 'High-value plots in designated commercial zones', 3, 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('apartment', 'Flat / Apartment', '??????? / ??????????????', 'Ready and ongoing residential apartments', 4, 0, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('residential-building', 'Residential Building', '?????? ???', 'Complete residential multi-storey building', 5, 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('commercial-building', 'Commercial Building', '????????? ???', 'Commercial corporate spaces, shopping towers', 6, 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('development-land', 'Land for Development (JV)', '?????? ?????? ??? (JV)', 'Land available for joint venture development', 7, 0, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('developer-project', 'Developer Project', '???????? ???????', 'Comprehensive developer residential or mixed project', 8, 0, strftime('%s','now') * 1000, strftime('%s','now') * 1000);

INSERT OR IGNORE INTO areas (id, name_en, name_bn, upazila, district, division, is_active, created_at, updated_at) VALUES
  ('agrabad', 'Agrabad Commercial Area', '???????? ??/?', 'Double Mooring', 'Chattogram', 'Chattogram', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('gec-circle', 'GEC Circle', '????? ???', 'Panchlaish', 'Chattogram', 'Chattogram', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('khulshi', 'Khulshi', '?????', 'Khulshi', 'Chattogram', 'Chattogram', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('south-khulshi', 'South Khulshi', '?????? ?????', 'Khulshi', 'Chattogram', 'Chattogram', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('nasirabad', 'Nasirabad Housing Society', '????????? ?????? ???????', 'Panchlaish', 'Chattogram', 'Chattogram', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('panchlaish', 'Panchlaish R/A', '???????? ?/?', 'Panchlaish', 'Chattogram', 'Chattogram', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('halishahar', 'Halishahar H/E', '??????? ???/?', 'Halishahar', 'Chattogram', 'Chattogram', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('chawkbazar', 'Chawkbazar', '???????', 'Bakalia', 'Chattogram', 'Chattogram', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('chandgaon', 'Chandgaon R/A', '????????? ?/?', 'Chandgaon', 'Chattogram', 'Chattogram', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('kotwali', 'Kotwali / Anderkilla', '????????? / ???????????', 'Kotwali', 'Chattogram', 'Chattogram', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('bayazid', 'Bayazid Bostami', '??????? ????????', 'Bayazid', 'Chattogram', 'Chattogram', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('muradpur', 'Muradpur', '????????', 'Panchlaish', 'Chattogram', 'Chattogram', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);

INSERT OR IGNORE INTO agent_companies (id, name, code, license_no, contact_person, phone, email, address, is_verified, created_at, updated_at) VALUES
  ('comp_epic', 'EPIC Properties Limited', 'epic', 'CTG-DEV-001', 'Managing Director', '+8801711000001', 'info@epic.com.bd', 'Epic Center, 19 Barik Building, Agrabad, Chattogram', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('comp_bti', 'Building Technology & Ideas (bti)', 'bti', 'CTG-DEV-002', 'Head of Sales', '+8801711000002', 'info@btibd.com', 'bti Landmark, Nasirabad, Chattogram', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('comp_cpdl', 'CPDL Real Estate', 'cpdl', 'CTG-DEV-003', 'Operations Director', '+8801711000003', 'info@cpdl.com.bd', 'CPDL Complex, GEC Circle, Chattogram', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('comp_other', 'Independent / Private Brokerage', 'other', 'CTG-AGT-GEN', 'Executive Desk', '+8801711000099', 'info@mehediit.com', 'Bay Commercial Center, Level 5, Chattogram', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
-- LOCAL DEMO ONLY - NEVER APPLY TO PRODUCTION
-- Auto-generated comprehensive demo dataset for local testing

-- ============================================================================
-- 1. USERS & PIN CREDENTIALS
-- ============================================================================
INSERT OR REPLACE INTO users (id, mobile, name, role, account_status, rejection_reason, language, created_at, updated_at) VALUES ('usr_admin_master', '+8801700000001', 'Super Admin PropertyDesk', 'admin', 'approved', NULL, 'bn', strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO pin_credentials (id, user_id, pin_hash, pin_expires_at, failed_attempts, created_at, updated_at) VALUES ('pin_usr_admin_master', 'usr_admin_master', 'pbkdf2$100000$869b55667920adafbea2836844d3712a$991e41653ad5fb5f952d815f2cfb3cbf79ec087611df88b7f1e5a2864b7c53d4', (strftime('%s','now') + 31536000) * 1000, 0, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO users (id, mobile, name, role, account_status, rejection_reason, language, created_at, updated_at) VALUES ('usr_buyer_1', '+8801300000001', 'তানভীর আহমেদ (Buyer 1)', 'buyer', 'approved', NULL, 'bn', strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO pin_credentials (id, user_id, pin_hash, pin_expires_at, failed_attempts, created_at, updated_at) VALUES ('pin_usr_buyer_1', 'usr_buyer_1', 'pbkdf2$100000$869b55667920adafbea2836844d3712a$991e41653ad5fb5f952d815f2cfb3cbf79ec087611df88b7f1e5a2864b7c53d4', (strftime('%s','now') + 31536000) * 1000, 0, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO users (id, mobile, name, role, account_status, rejection_reason, language, created_at, updated_at) VALUES ('usr_buyer_2', '+8801300000002', 'নাসরীন আক্তার (Buyer 2)', 'buyer', 'approved', NULL, 'bn', strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO pin_credentials (id, user_id, pin_hash, pin_expires_at, failed_attempts, created_at, updated_at) VALUES ('pin_usr_buyer_2', 'usr_buyer_2', 'pbkdf2$100000$869b55667920adafbea2836844d3712a$991e41653ad5fb5f952d815f2cfb3cbf79ec087611df88b7f1e5a2864b7c53d4', (strftime('%s','now') + 31536000) * 1000, 0, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO users (id, mobile, name, role, account_status, rejection_reason, language, created_at, updated_at) VALUES ('usr_seller_1', '+8801300000003', 'কামাল চৌধুরী (Seller 1)', 'seller', 'approved', NULL, 'bn', strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO pin_credentials (id, user_id, pin_hash, pin_expires_at, failed_attempts, created_at, updated_at) VALUES ('pin_usr_seller_1', 'usr_seller_1', 'pbkdf2$100000$869b55667920adafbea2836844d3712a$991e41653ad5fb5f952d815f2cfb3cbf79ec087611df88b7f1e5a2864b7c53d4', (strftime('%s','now') + 31536000) * 1000, 0, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO users (id, mobile, name, role, account_status, rejection_reason, language, created_at, updated_at) VALUES ('usr_seller_2', '+8801300000004', 'রাশিদা বেগম (Seller 2)', 'seller', 'approved', NULL, 'bn', strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO pin_credentials (id, user_id, pin_hash, pin_expires_at, failed_attempts, created_at, updated_at) VALUES ('pin_usr_seller_2', 'usr_seller_2', 'pbkdf2$100000$869b55667920adafbea2836844d3712a$991e41653ad5fb5f952d815f2cfb3cbf79ec087611df88b7f1e5a2864b7c53d4', (strftime('%s','now') + 31536000) * 1000, 0, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO users (id, mobile, name, role, account_status, rejection_reason, language, created_at, updated_at) VALUES ('usr_agent_epic', '+8801300000005', 'আরিফুল ইসলাম (EPIC Agent)', 'agent', 'approved', NULL, 'bn', strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO pin_credentials (id, user_id, pin_hash, pin_expires_at, failed_attempts, created_at, updated_at) VALUES ('pin_usr_agent_epic', 'usr_agent_epic', 'pbkdf2$100000$869b55667920adafbea2836844d3712a$991e41653ad5fb5f952d815f2cfb3cbf79ec087611df88b7f1e5a2864b7c53d4', (strftime('%s','now') + 31536000) * 1000, 0, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO users (id, mobile, name, role, account_status, rejection_reason, language, created_at, updated_at) VALUES ('usr_agent_bti', '+8801300000006', 'মাহমুদ হাসান (BTI Agent)', 'agent', 'approved', NULL, 'bn', strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO pin_credentials (id, user_id, pin_hash, pin_expires_at, failed_attempts, created_at, updated_at) VALUES ('pin_usr_agent_bti', 'usr_agent_bti', 'pbkdf2$100000$869b55667920adafbea2836844d3712a$991e41653ad5fb5f952d815f2cfb3cbf79ec087611df88b7f1e5a2864b7c53d4', (strftime('%s','now') + 31536000) * 1000, 0, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO users (id, mobile, name, role, account_status, rejection_reason, language, created_at, updated_at) VALUES ('usr_dev_1', '+8801300000007', 'প্রকৌশলী রফিক উল্লাহ (Developer)', 'developer', 'approved', NULL, 'bn', strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO pin_credentials (id, user_id, pin_hash, pin_expires_at, failed_attempts, created_at, updated_at) VALUES ('pin_usr_dev_1', 'usr_dev_1', 'pbkdf2$100000$869b55667920adafbea2836844d3712a$991e41653ad5fb5f952d815f2cfb3cbf79ec087611df88b7f1e5a2864b7c53d4', (strftime('%s','now') + 31536000) * 1000, 0, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO users (id, mobile, name, role, account_status, rejection_reason, language, created_at, updated_at) VALUES ('usr_pending_1', '+8801300000008', 'সাকিব মাহমুদ (Pending User)', 'buyer', 'pending', NULL, 'bn', strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO pin_credentials (id, user_id, pin_hash, pin_expires_at, failed_attempts, created_at, updated_at) VALUES ('pin_usr_pending_1', 'usr_pending_1', 'pbkdf2$100000$869b55667920adafbea2836844d3712a$991e41653ad5fb5f952d815f2cfb3cbf79ec087611df88b7f1e5a2864b7c53d4', (strftime('%s','now') + 31536000) * 1000, 0, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO users (id, mobile, name, role, account_status, rejection_reason, language, created_at, updated_at) VALUES ('usr_rejected_1', '+8801300000009', 'ফারুক আহমেদ (Rejected User)', 'seller', 'rejected', 'অসম্পূর্ণ কাগজপত্র ও ভুল তথ্য', 'bn', strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO pin_credentials (id, user_id, pin_hash, pin_expires_at, failed_attempts, created_at, updated_at) VALUES ('pin_usr_rejected_1', 'usr_rejected_1', 'pbkdf2$100000$869b55667920adafbea2836844d3712a$991e41653ad5fb5f952d815f2cfb3cbf79ec087611df88b7f1e5a2864b7c53d4', (strftime('%s','now') + 31536000) * 1000, 0, strftime('%s','now') * 1000, strftime('%s','now') * 1000);

-- Profiles for Agents & Developer
INSERT OR REPLACE INTO agent_profiles (id, user_id, company_id, company_name, agent_license, experience_years, created_at, updated_at) VALUES ('prof_agent_epic', 'usr_agent_epic', 'comp_epic', 'EPIC Properties Limited', 'AGT-EPIC-2024', 5, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO agent_profiles (id, user_id, company_id, company_name, agent_license, experience_years, created_at, updated_at) VALUES ('prof_agent_bti', 'usr_agent_bti', 'comp_bti', 'Building Technology & Ideas (bti)', 'AGT-BTI-2024', 8, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO developer_profiles (id, user_id, company_name, contact_person, office_address, experience, description, created_at, updated_at) VALUES ('prof_dev_1', 'usr_dev_1', 'Chattogram Bay Developments Ltd.', 'রফিক উল্লাহ', 'Agrabad Commercial Area, Chattogram', '12 Years', 'Leading residential and JV developer in CTG', strftime('%s','now') * 1000, strftime('%s','now') * 1000);

-- ============================================================================
-- 2. PROPERTIES (30 PROPERTIES)
-- ============================================================================
INSERT OR REPLACE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'prop_demo_1001', 'PROP-1001', 'usr_seller_2', 'usr_agent_bti', 'land', 'land', 'sale',
  'PRIVATE-TITLE-1', 'জমি, 5 কাঠা, আগ্রাবাদ সি/এ', 'Chattogram', 'Chattogram', 'Double Mooring', 'আগ্রাবাদ সি/এ', 'agrabad',
  'PRIVATE-BLOCK-1', 'PRIVATE-ROAD-1', 'PRIVATE-SECTOR-1', 'PRIVATE-ADDRESS-1, Block-1, Road-1, আগ্রাবাদ সি/এ',
  5, 'katha', 3600, 15000000, 'total', 1, 7777777,
  'চট্টগ্রামের অভিজাত আগ্রাবাদ সি/এ এলাকায় অবস্থিত আকর্ষণীয় এবং নিষ্কন্টক প্রপার্টি। সর্বাধুনিক নাগরিক সুবিধা ও প্রশস্ত যোগাযোগ ব্যবস্থা সম্বলিত।', 40, 'দক্ষিণমুখী', 1, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'PRIVATE-NOTE-1', 'PRIVATE-NOTES-1', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', strftime('%s','now') * 1000 - 3600000, strftime('%s','now') * 1000, NULL
);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1001_owner', 'prop_demo_1001', 'owner_name', 'PRIVATE-OWNER-1', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1001_notes', 'prop_demo_1001', 'internal_notes', 'PRIVATE-NOTES-1', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'prop_demo_1002', 'PROP-1002', 'usr_seller_1', 'usr_seller_1', 'residential-plot', 'residential-plot', 'sale',
  'PRIVATE-TITLE-2', 'আবাসিক প্লট, 6 কাঠা, জিইসি মোড়', 'Chattogram', 'Chattogram', 'Panchlaish', 'জিইসি মোড়', 'gec-circle',
  'PRIVATE-BLOCK-2', 'PRIVATE-ROAD-2', 'PRIVATE-SECTOR-2', 'PRIVATE-ADDRESS-2, Block-2, Road-2, জিইসি মোড়',
  6, 'katha', 4320, 18000000, 'total', 1, 7777777,
  'চট্টগ্রামের অভিজাত জিইসি মোড় এলাকায় অবস্থিত আকর্ষণীয় এবং নিষ্কন্টক প্রপার্টি। সর্বাধুনিক নাগরিক সুবিধা ও প্রশস্ত যোগাযোগ ব্যবস্থা সম্বলিত।', 40, 'দক্ষিণমুখী', 0, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'PRIVATE-NOTE-2', 'PRIVATE-NOTES-2', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', strftime('%s','now') * 1000 - 7200000, strftime('%s','now') * 1000, NULL
);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1002_owner', 'prop_demo_1002', 'owner_name', 'PRIVATE-OWNER-2', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1002_notes', 'prop_demo_1002', 'internal_notes', 'PRIVATE-NOTES-2', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'prop_demo_1003', 'PROP-1003', 'usr_seller_2', 'usr_agent_epic', 'commercial-plot', 'commercial-plot', 'sale',
  'PRIVATE-TITLE-3', 'বাণিজ্যিক প্লট, 7 কাঠা, খুলশী', 'Chattogram', 'Chattogram', 'Khulshi', 'খুলশী', 'khulshi',
  'PRIVATE-BLOCK-3', 'PRIVATE-ROAD-3', 'PRIVATE-SECTOR-3', 'PRIVATE-ADDRESS-3, Block-3, Road-3, খুলশী',
  7, 'katha', 5040, 21000000, 'total', 1, 7777777,
  'চট্টগ্রামের অভিজাত খুলশী এলাকায় অবস্থিত আকর্ষণীয় এবং নিষ্কন্টক প্রপার্টি। সর্বাধুনিক নাগরিক সুবিধা ও প্রশস্ত যোগাযোগ ব্যবস্থা সম্বলিত।', 40, 'দক্ষিণমুখী', 1, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'PRIVATE-NOTE-3', 'PRIVATE-NOTES-3', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', strftime('%s','now') * 1000 - 10800000, strftime('%s','now') * 1000, NULL
);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1003_owner', 'prop_demo_1003', 'owner_name', 'PRIVATE-OWNER-3', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1003_notes', 'prop_demo_1003', 'internal_notes', 'PRIVATE-NOTES-3', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'prop_demo_1004', 'PROP-1004', 'usr_seller_1', 'usr_agent_bti', 'apartment', 'apartment', 'sale',
  'PRIVATE-TITLE-4', 'ফ্ল্যাট / অ্যাপার্টমেন্ট, 1400 বর্গফুট, দক্ষিণ খুলশী', 'Chattogram', 'Chattogram', 'Khulshi', 'দক্ষিণ খুলশী', 'south-khulshi',
  'PRIVATE-BLOCK-4', 'PRIVATE-ROAD-4', 'PRIVATE-SECTOR-4', 'PRIVATE-ADDRESS-4, Block-4, Road-4, দক্ষিণ খুলশী',
  1400, 'sqft', 1400, 9100000, 'total', 1, 7777777,
  'চট্টগ্রামের অভিজাত দক্ষিণ খুলশী এলাকায় অবস্থিত আকর্ষণীয় এবং নিষ্কন্টক প্রপার্টি। সর্বাধুনিক নাগরিক সুবিধা ও প্রশস্ত যোগাযোগ ব্যবস্থা সম্বলিত।', 40, 'দক্ষিণমুখী', 0, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'PRIVATE-NOTE-4', 'PRIVATE-NOTES-4', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', strftime('%s','now') * 1000 - 14400000, strftime('%s','now') * 1000, NULL
);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1004_owner', 'prop_demo_1004', 'owner_name', 'PRIVATE-OWNER-4', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1004_notes', 'prop_demo_1004', 'internal_notes', 'PRIVATE-NOTES-4', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'prop_demo_1005', 'PROP-1005', 'usr_seller_2', 'usr_seller_2', 'residential-building', 'residential-building', 'sale',
  'PRIVATE-TITLE-5', 'আবাসিক ভবন, 1450 বর্গফুট, নাসিরাবাদ হাউজিং সোসাইটি', 'Chattogram', 'Chattogram', 'Panchlaish', 'নাসিরাবাদ হাউজিং সোসাইটি', 'nasirabad',
  'PRIVATE-BLOCK-5', 'PRIVATE-ROAD-5', 'PRIVATE-SECTOR-5', 'PRIVATE-ADDRESS-5, Block-5, Road-5, নাসিরাবাদ হাউজিং সোসাইটি',
  1450, 'sqft', 1450, 9425000, 'total', 1, 7777777,
  'চট্টগ্রামের অভিজাত নাসিরাবাদ হাউজিং সোসাইটি এলাকায় অবস্থিত আকর্ষণীয় এবং নিষ্কন্টক প্রপার্টি। সর্বাধুনিক নাগরিক সুবিধা ও প্রশস্ত যোগাযোগ ব্যবস্থা সম্বলিত।', 40, 'দক্ষিণমুখী', 1, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'PRIVATE-NOTE-5', 'PRIVATE-NOTES-5', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', strftime('%s','now') * 1000 - 18000000, strftime('%s','now') * 1000, NULL
);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1005_owner', 'prop_demo_1005', 'owner_name', 'PRIVATE-OWNER-5', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1005_notes', 'prop_demo_1005', 'internal_notes', 'PRIVATE-NOTES-5', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'prop_demo_1006', 'PROP-1006', 'usr_seller_1', 'usr_agent_epic', 'commercial-building', 'commercial-building', 'sale',
  'PRIVATE-TITLE-6', 'বাণিজ্যিক ভবন, 1500 বর্গফুট, পাঁচলাইশ আ/এ', 'Chattogram', 'Chattogram', 'Panchlaish', 'পাঁচলাইশ আ/এ', 'panchlaish',
  'PRIVATE-BLOCK-6', 'PRIVATE-ROAD-6', 'PRIVATE-SECTOR-6', 'PRIVATE-ADDRESS-6, Block-6, Road-6, পাঁচলাইশ আ/এ',
  1500, 'sqft', 1500, 9750000, 'total', 1, 7777777,
  'চট্টগ্রামের অভিজাত পাঁচলাইশ আ/এ এলাকায় অবস্থিত আকর্ষণীয় এবং নিষ্কন্টক প্রপার্টি। সর্বাধুনিক নাগরিক সুবিধা ও প্রশস্ত যোগাযোগ ব্যবস্থা সম্বলিত।', 40, 'দক্ষিণমুখী', 0, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'PRIVATE-NOTE-6', 'PRIVATE-NOTES-6', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', strftime('%s','now') * 1000 - 21600000, strftime('%s','now') * 1000, NULL
);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1006_owner', 'prop_demo_1006', 'owner_name', 'PRIVATE-OWNER-6', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1006_notes', 'prop_demo_1006', 'internal_notes', 'PRIVATE-NOTES-6', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'prop_demo_1007', 'PROP-1007', 'usr_seller_2', 'usr_agent_bti', 'development-land', 'development-land', 'development',
  'PRIVATE-TITLE-7', 'উন্নয়ন উপযোগী জমি (JV), 11 কাঠা, হালিশহর এইচ/ই', 'Chattogram', 'Chattogram', 'Halishahar', 'হালিশহর এইচ/ই', 'halishahar',
  'PRIVATE-BLOCK-7', 'PRIVATE-ROAD-7', 'PRIVATE-SECTOR-7', 'PRIVATE-ADDRESS-7, Block-7, Road-7, হালিশহর এইচ/ই',
  11, 'katha', 7920, 33000000, 'total', 1, 7777777,
  'চট্টগ্রামের অভিজাত হালিশহর এইচ/ই এলাকায় অবস্থিত আকর্ষণীয় এবং নিষ্কন্টক প্রপার্টি। সর্বাধুনিক নাগরিক সুবিধা ও প্রশস্ত যোগাযোগ ব্যবস্থা সম্বলিত।', 40, 'দক্ষিণমুখী', 1, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'PRIVATE-NOTE-7', 'PRIVATE-NOTES-7', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', strftime('%s','now') * 1000 - 25200000, strftime('%s','now') * 1000, NULL
);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1007_owner', 'prop_demo_1007', 'owner_name', 'PRIVATE-OWNER-7', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1007_notes', 'prop_demo_1007', 'internal_notes', 'PRIVATE-NOTES-7', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'prop_demo_1008', 'PROP-1008', 'usr_seller_1', 'usr_seller_1', 'developer-project', 'developer-project', 'sale',
  'PRIVATE-TITLE-8', 'ডেভেলপার প্রকল্প, 1600 বর্গফুট, চকবাজার', 'Chattogram', 'Chattogram', 'Bakalia', 'চকবাজার', 'chawkbazar',
  'PRIVATE-BLOCK-8', 'PRIVATE-ROAD-8', 'PRIVATE-SECTOR-8', 'PRIVATE-ADDRESS-8, Block-8, Road-8, চকবাজার',
  1600, 'sqft', 1600, 10400000, 'total', 1, 7777777,
  'চট্টগ্রামের অভিজাত চকবাজার এলাকায় অবস্থিত আকর্ষণীয় এবং নিষ্কন্টক প্রপার্টি। সর্বাধুনিক নাগরিক সুবিধা ও প্রশস্ত যোগাযোগ ব্যবস্থা সম্বলিত।', 40, 'দক্ষিণমুখী', 0, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'PRIVATE-NOTE-8', 'PRIVATE-NOTES-8', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', strftime('%s','now') * 1000 - 28800000, strftime('%s','now') * 1000, NULL
);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1008_owner', 'prop_demo_1008', 'owner_name', 'PRIVATE-OWNER-8', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1008_notes', 'prop_demo_1008', 'internal_notes', 'PRIVATE-NOTES-8', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'prop_demo_1009', 'PROP-1009', 'usr_seller_2', 'usr_agent_epic', 'land', 'land', 'sale',
  'PRIVATE-TITLE-9', 'জমি, 5 কাঠা, চান্দগাঁও আ/এ', 'Chattogram', 'Chattogram', 'Chandgaon', 'চান্দগাঁও আ/এ', 'chandgaon',
  'PRIVATE-BLOCK-9', 'PRIVATE-ROAD-9', 'PRIVATE-SECTOR-9', 'PRIVATE-ADDRESS-9, Block-9, Road-9, চান্দগাঁও আ/এ',
  5, 'katha', 3600, 15000000, 'total', 1, 7777777,
  'চট্টগ্রামের অভিজাত চান্দগাঁও আ/এ এলাকায় অবস্থিত আকর্ষণীয় এবং নিষ্কন্টক প্রপার্টি। সর্বাধুনিক নাগরিক সুবিধা ও প্রশস্ত যোগাযোগ ব্যবস্থা সম্বলিত।', 40, 'দক্ষিণমুখী', 1, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'PRIVATE-NOTE-9', 'PRIVATE-NOTES-9', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', strftime('%s','now') * 1000 - 32400000, strftime('%s','now') * 1000, NULL
);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1009_owner', 'prop_demo_1009', 'owner_name', 'PRIVATE-OWNER-9', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1009_notes', 'prop_demo_1009', 'internal_notes', 'PRIVATE-NOTES-9', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'prop_demo_1010', 'PROP-1010', 'usr_seller_1', 'usr_agent_bti', 'residential-plot', 'residential-plot', 'sale',
  'PRIVATE-TITLE-10', 'আবাসিক প্লট, 6 কাঠা, কোতোয়ালী / আন্দরকিল্লা', 'Chattogram', 'Chattogram', 'Kotwali', 'কোতোয়ালী / আন্দরকিল্লা', 'kotwali',
  'PRIVATE-BLOCK-10', 'PRIVATE-ROAD-10', 'PRIVATE-SECTOR-10', 'PRIVATE-ADDRESS-10, Block-10, Road-10, কোতোয়ালী / আন্দরকিল্লা',
  6, 'katha', 4320, 18000000, 'total', 1, 7777777,
  'চট্টগ্রামের অভিজাত কোতোয়ালী / আন্দরকিল্লা এলাকায় অবস্থিত আকর্ষণীয় এবং নিষ্কন্টক প্রপার্টি। সর্বাধুনিক নাগরিক সুবিধা ও প্রশস্ত যোগাযোগ ব্যবস্থা সম্বলিত।', 40, 'দক্ষিণমুখী', 0, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'PRIVATE-NOTE-10', 'PRIVATE-NOTES-10', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', strftime('%s','now') * 1000 - 36000000, strftime('%s','now') * 1000, NULL
);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1010_owner', 'prop_demo_1010', 'owner_name', 'PRIVATE-OWNER-10', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1010_notes', 'prop_demo_1010', 'internal_notes', 'PRIVATE-NOTES-10', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'prop_demo_1011', 'PROP-1011', 'usr_seller_2', 'usr_seller_2', 'commercial-plot', 'commercial-plot', 'sale',
  'PRIVATE-TITLE-11', 'বাণিজ্যিক প্লট, 7 কাঠা, বায়েজিদ বোস্তামী', 'Chattogram', 'Chattogram', 'Bayazid', 'বায়েজিদ বোস্তামী', 'bayazid',
  'PRIVATE-BLOCK-11', 'PRIVATE-ROAD-11', 'PRIVATE-SECTOR-11', 'PRIVATE-ADDRESS-11, Block-11, Road-11, বায়েজিদ বোস্তামী',
  7, 'katha', 5040, 21000000, 'total', 1, 7777777,
  'চট্টগ্রামের অভিজাত বায়েজিদ বোস্তামী এলাকায় অবস্থিত আকর্ষণীয় এবং নিষ্কন্টক প্রপার্টি। সর্বাধুনিক নাগরিক সুবিধা ও প্রশস্ত যোগাযোগ ব্যবস্থা সম্বলিত।', 40, 'দক্ষিণমুখী', 1, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'PRIVATE-NOTE-11', 'PRIVATE-NOTES-11', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', strftime('%s','now') * 1000 - 39600000, strftime('%s','now') * 1000, NULL
);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1011_owner', 'prop_demo_1011', 'owner_name', 'PRIVATE-OWNER-11', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1011_notes', 'prop_demo_1011', 'internal_notes', 'PRIVATE-NOTES-11', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'prop_demo_1012', 'PROP-1012', 'usr_seller_1', 'usr_agent_epic', 'apartment', 'apartment', 'sale',
  'PRIVATE-TITLE-12', 'ফ্ল্যাট / অ্যাপার্টমেন্ট, 1800 বর্গফুট, মুরাদপুর', 'Chattogram', 'Chattogram', 'Panchlaish', 'মুরাদপুর', 'muradpur',
  'PRIVATE-BLOCK-12', 'PRIVATE-ROAD-12', 'PRIVATE-SECTOR-12', 'PRIVATE-ADDRESS-12, Block-12, Road-12, মুরাদপুর',
  1800, 'sqft', 1800, 11700000, 'total', 1, 7777777,
  'চট্টগ্রামের অভিজাত মুরাদপুর এলাকায় অবস্থিত আকর্ষণীয় এবং নিষ্কন্টক প্রপার্টি। সর্বাধুনিক নাগরিক সুবিধা ও প্রশস্ত যোগাযোগ ব্যবস্থা সম্বলিত।', 40, 'দক্ষিণমুখী', 0, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'PRIVATE-NOTE-12', 'PRIVATE-NOTES-12', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', strftime('%s','now') * 1000 - 43200000, strftime('%s','now') * 1000, NULL
);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1012_owner', 'prop_demo_1012', 'owner_name', 'PRIVATE-OWNER-12', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1012_notes', 'prop_demo_1012', 'internal_notes', 'PRIVATE-NOTES-12', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'prop_demo_1013', 'PROP-1013', 'usr_seller_2', 'usr_agent_bti', 'residential-building', 'residential-building', 'sale',
  'PRIVATE-TITLE-13', 'আবাসিক ভবন, 1850 বর্গফুট, আগ্রাবাদ সি/এ', 'Chattogram', 'Chattogram', 'Double Mooring', 'আগ্রাবাদ সি/এ', 'agrabad',
  'PRIVATE-BLOCK-13', 'PRIVATE-ROAD-13', 'PRIVATE-SECTOR-13', 'PRIVATE-ADDRESS-13, Block-13, Road-13, আগ্রাবাদ সি/এ',
  1850, 'sqft', 1850, 12025000, 'total', 1, 7777777,
  'চট্টগ্রামের অভিজাত আগ্রাবাদ সি/এ এলাকায় অবস্থিত আকর্ষণীয় এবং নিষ্কন্টক প্রপার্টি। সর্বাধুনিক নাগরিক সুবিধা ও প্রশস্ত যোগাযোগ ব্যবস্থা সম্বলিত।', 40, 'দক্ষিণমুখী', 1, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'PRIVATE-NOTE-13', 'PRIVATE-NOTES-13', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', strftime('%s','now') * 1000 - 46800000, strftime('%s','now') * 1000, NULL
);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1013_owner', 'prop_demo_1013', 'owner_name', 'PRIVATE-OWNER-13', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1013_notes', 'prop_demo_1013', 'internal_notes', 'PRIVATE-NOTES-13', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'prop_demo_1014', 'PROP-1014', 'usr_seller_1', 'usr_seller_1', 'commercial-building', 'commercial-building', 'sale',
  'PRIVATE-TITLE-14', 'বাণিজ্যিক ভবন, 1900 বর্গফুট, জিইসি মোড়', 'Chattogram', 'Chattogram', 'Panchlaish', 'জিইসি মোড়', 'gec-circle',
  'PRIVATE-BLOCK-14', 'PRIVATE-ROAD-14', 'PRIVATE-SECTOR-14', 'PRIVATE-ADDRESS-14, Block-14, Road-14, জিইসি মোড়',
  1900, 'sqft', 1900, 12350000, 'total', 1, 7777777,
  'চট্টগ্রামের অভিজাত জিইসি মোড় এলাকায় অবস্থিত আকর্ষণীয় এবং নিষ্কন্টক প্রপার্টি। সর্বাধুনিক নাগরিক সুবিধা ও প্রশস্ত যোগাযোগ ব্যবস্থা সম্বলিত।', 40, 'দক্ষিণমুখী', 0, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'PRIVATE-NOTE-14', 'PRIVATE-NOTES-14', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', strftime('%s','now') * 1000 - 50400000, strftime('%s','now') * 1000, NULL
);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1014_owner', 'prop_demo_1014', 'owner_name', 'PRIVATE-OWNER-14', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1014_notes', 'prop_demo_1014', 'internal_notes', 'PRIVATE-NOTES-14', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'prop_demo_1015', 'PROP-1015', 'usr_seller_2', 'usr_agent_epic', 'development-land', 'development-land', 'development',
  'PRIVATE-TITLE-15', 'উন্নয়ন উপযোগী জমি (JV), 11 কাঠা, খুলশী', 'Chattogram', 'Chattogram', 'Khulshi', 'খুলশী', 'khulshi',
  'PRIVATE-BLOCK-15', 'PRIVATE-ROAD-15', 'PRIVATE-SECTOR-15', 'PRIVATE-ADDRESS-15, Block-15, Road-15, খুলশী',
  11, 'katha', 7920, 33000000, 'total', 1, 7777777,
  'চট্টগ্রামের অভিজাত খুলশী এলাকায় অবস্থিত আকর্ষণীয় এবং নিষ্কন্টক প্রপার্টি। সর্বাধুনিক নাগরিক সুবিধা ও প্রশস্ত যোগাযোগ ব্যবস্থা সম্বলিত।', 40, 'দক্ষিণমুখী', 1, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'PRIVATE-NOTE-15', 'PRIVATE-NOTES-15', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', strftime('%s','now') * 1000 - 54000000, strftime('%s','now') * 1000, NULL
);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1015_owner', 'prop_demo_1015', 'owner_name', 'PRIVATE-OWNER-15', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1015_notes', 'prop_demo_1015', 'internal_notes', 'PRIVATE-NOTES-15', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'prop_demo_1016', 'PROP-1016', 'usr_seller_1', 'usr_agent_bti', 'developer-project', 'developer-project', 'sale',
  'PRIVATE-TITLE-16', 'ডেভেলপার প্রকল্প, 2000 বর্গফুট, দক্ষিণ খুলশী', 'Chattogram', 'Chattogram', 'Khulshi', 'দক্ষিণ খুলশী', 'south-khulshi',
  'PRIVATE-BLOCK-16', 'PRIVATE-ROAD-16', 'PRIVATE-SECTOR-16', 'PRIVATE-ADDRESS-16, Block-16, Road-16, দক্ষিণ খুলশী',
  2000, 'sqft', 2000, 13000000, 'total', 1, 7777777,
  'চট্টগ্রামের অভিজাত দক্ষিণ খুলশী এলাকায় অবস্থিত আকর্ষণীয় এবং নিষ্কন্টক প্রপার্টি। সর্বাধুনিক নাগরিক সুবিধা ও প্রশস্ত যোগাযোগ ব্যবস্থা সম্বলিত।', 40, 'দক্ষিণমুখী', 0, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'PRIVATE-NOTE-16', 'PRIVATE-NOTES-16', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', strftime('%s','now') * 1000 - 57600000, strftime('%s','now') * 1000, NULL
);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1016_owner', 'prop_demo_1016', 'owner_name', 'PRIVATE-OWNER-16', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1016_notes', 'prop_demo_1016', 'internal_notes', 'PRIVATE-NOTES-16', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'prop_demo_1017', 'PROP-1017', 'usr_seller_2', 'usr_seller_2', 'land', 'land', 'sale',
  'PRIVATE-TITLE-17', 'জমি, 5 কাঠা, নাসিরাবাদ হাউজিং সোসাইটি', 'Chattogram', 'Chattogram', 'Panchlaish', 'নাসিরাবাদ হাউজিং সোসাইটি', 'nasirabad',
  'PRIVATE-BLOCK-17', 'PRIVATE-ROAD-17', 'PRIVATE-SECTOR-17', 'PRIVATE-ADDRESS-17, Block-17, Road-17, নাসিরাবাদ হাউজিং সোসাইটি',
  5, 'katha', 3600, 15000000, 'total', 1, 7777777,
  'চট্টগ্রামের অভিজাত নাসিরাবাদ হাউজিং সোসাইটি এলাকায় অবস্থিত আকর্ষণীয় এবং নিষ্কন্টক প্রপার্টি। সর্বাধুনিক নাগরিক সুবিধা ও প্রশস্ত যোগাযোগ ব্যবস্থা সম্বলিত।', 40, 'দক্ষিণমুখী', 1, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'PRIVATE-NOTE-17', 'PRIVATE-NOTES-17', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', strftime('%s','now') * 1000 - 61200000, strftime('%s','now') * 1000, NULL
);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1017_owner', 'prop_demo_1017', 'owner_name', 'PRIVATE-OWNER-17', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1017_notes', 'prop_demo_1017', 'internal_notes', 'PRIVATE-NOTES-17', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'prop_demo_1018', 'PROP-1018', 'usr_seller_1', 'usr_agent_epic', 'residential-plot', 'residential-plot', 'sale',
  'PRIVATE-TITLE-18', 'আবাসিক প্লট, 6 কাঠা, পাঁচলাইশ আ/এ', 'Chattogram', 'Chattogram', 'Panchlaish', 'পাঁচলাইশ আ/এ', 'panchlaish',
  'PRIVATE-BLOCK-18', 'PRIVATE-ROAD-18', 'PRIVATE-SECTOR-18', 'PRIVATE-ADDRESS-18, Block-18, Road-18, পাঁচলাইশ আ/এ',
  6, 'katha', 4320, 18000000, 'total', 1, 7777777,
  'চট্টগ্রামের অভিজাত পাঁচলাইশ আ/এ এলাকায় অবস্থিত আকর্ষণীয় এবং নিষ্কন্টক প্রপার্টি। সর্বাধুনিক নাগরিক সুবিধা ও প্রশস্ত যোগাযোগ ব্যবস্থা সম্বলিত।', 40, 'দক্ষিণমুখী', 0, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'PRIVATE-NOTE-18', 'PRIVATE-NOTES-18', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', strftime('%s','now') * 1000 - 64800000, strftime('%s','now') * 1000, NULL
);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1018_owner', 'prop_demo_1018', 'owner_name', 'PRIVATE-OWNER-18', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1018_notes', 'prop_demo_1018', 'internal_notes', 'PRIVATE-NOTES-18', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'prop_demo_1019', 'PROP-1019', 'usr_seller_2', 'usr_agent_bti', 'commercial-plot', 'commercial-plot', 'sale',
  'PRIVATE-TITLE-19', 'বাণিজ্যিক প্লট, 7 কাঠা, হালিশহর এইচ/ই', 'Chattogram', 'Chattogram', 'Halishahar', 'হালিশহর এইচ/ই', 'halishahar',
  'PRIVATE-BLOCK-19', 'PRIVATE-ROAD-19', 'PRIVATE-SECTOR-19', 'PRIVATE-ADDRESS-19, Block-19, Road-19, হালিশহর এইচ/ই',
  7, 'katha', 5040, 21000000, 'total', 1, 7777777,
  'চট্টগ্রামের অভিজাত হালিশহর এইচ/ই এলাকায় অবস্থিত আকর্ষণীয় এবং নিষ্কন্টক প্রপার্টি। সর্বাধুনিক নাগরিক সুবিধা ও প্রশস্ত যোগাযোগ ব্যবস্থা সম্বলিত।', 40, 'দক্ষিণমুখী', 1, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'PRIVATE-NOTE-19', 'PRIVATE-NOTES-19', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', strftime('%s','now') * 1000 - 68400000, strftime('%s','now') * 1000, NULL
);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1019_owner', 'prop_demo_1019', 'owner_name', 'PRIVATE-OWNER-19', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1019_notes', 'prop_demo_1019', 'internal_notes', 'PRIVATE-NOTES-19', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'prop_demo_1020', 'PROP-1020', 'usr_seller_1', 'usr_seller_1', 'apartment', 'apartment', 'sale',
  'PRIVATE-TITLE-20', 'ফ্ল্যাট / অ্যাপার্টমেন্ট, 2200 বর্গফুট, চকবাজার', 'Chattogram', 'Chattogram', 'Bakalia', 'চকবাজার', 'chawkbazar',
  'PRIVATE-BLOCK-20', 'PRIVATE-ROAD-20', 'PRIVATE-SECTOR-20', 'PRIVATE-ADDRESS-20, Block-20, Road-20, চকবাজার',
  2200, 'sqft', 2200, 14300000, 'total', 1, 7777777,
  'চট্টগ্রামের অভিজাত চকবাজার এলাকায় অবস্থিত আকর্ষণীয় এবং নিষ্কন্টক প্রপার্টি। সর্বাধুনিক নাগরিক সুবিধা ও প্রশস্ত যোগাযোগ ব্যবস্থা সম্বলিত।', 40, 'দক্ষিণমুখী', 0, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'PRIVATE-NOTE-20', 'PRIVATE-NOTES-20', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', strftime('%s','now') * 1000 - 72000000, strftime('%s','now') * 1000, NULL
);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1020_owner', 'prop_demo_1020', 'owner_name', 'PRIVATE-OWNER-20', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1020_notes', 'prop_demo_1020', 'internal_notes', 'PRIVATE-NOTES-20', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'prop_demo_1021', 'PROP-1021', 'usr_seller_2', 'usr_agent_epic', 'residential-building', 'residential-building', 'sale',
  'PRIVATE-TITLE-21', 'আবাসিক ভবন, 2250 বর্গফুট, চান্দগাঁও আ/এ', 'Chattogram', 'Chattogram', 'Chandgaon', 'চান্দগাঁও আ/এ', 'chandgaon',
  'PRIVATE-BLOCK-21', 'PRIVATE-ROAD-21', 'PRIVATE-SECTOR-21', 'PRIVATE-ADDRESS-21, Block-21, Road-21, চান্দগাঁও আ/এ',
  2250, 'sqft', 2250, 14625000, 'total', 1, 7777777,
  'চট্টগ্রামের অভিজাত চান্দগাঁও আ/এ এলাকায় অবস্থিত আকর্ষণীয় এবং নিষ্কন্টক প্রপার্টি। সর্বাধুনিক নাগরিক সুবিধা ও প্রশস্ত যোগাযোগ ব্যবস্থা সম্বলিত।', 40, 'দক্ষিণমুখী', 1, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'PRIVATE-NOTE-21', 'PRIVATE-NOTES-21', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', strftime('%s','now') * 1000 - 75600000, strftime('%s','now') * 1000, NULL
);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1021_owner', 'prop_demo_1021', 'owner_name', 'PRIVATE-OWNER-21', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1021_notes', 'prop_demo_1021', 'internal_notes', 'PRIVATE-NOTES-21', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'prop_demo_1022', 'PROP-1022', 'usr_seller_1', 'usr_agent_bti', 'commercial-building', 'commercial-building', 'sale',
  'PRIVATE-TITLE-22', 'বাণিজ্যিক ভবন, 2300 বর্গফুট, কোতোয়ালী / আন্দরকিল্লা', 'Chattogram', 'Chattogram', 'Kotwali', 'কোতোয়ালী / আন্দরকিল্লা', 'kotwali',
  'PRIVATE-BLOCK-22', 'PRIVATE-ROAD-22', 'PRIVATE-SECTOR-22', 'PRIVATE-ADDRESS-22, Block-22, Road-22, কোতোয়ালী / আন্দরকিল্লা',
  2300, 'sqft', 2300, 14950000, 'total', 1, 7777777,
  'চট্টগ্রামের অভিজাত কোতোয়ালী / আন্দরকিল্লা এলাকায় অবস্থিত আকর্ষণীয় এবং নিষ্কন্টক প্রপার্টি। সর্বাধুনিক নাগরিক সুবিধা ও প্রশস্ত যোগাযোগ ব্যবস্থা সম্বলিত।', 40, 'দক্ষিণমুখী', 0, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'PRIVATE-NOTE-22', 'PRIVATE-NOTES-22', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', strftime('%s','now') * 1000 - 79200000, strftime('%s','now') * 1000, NULL
);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1022_owner', 'prop_demo_1022', 'owner_name', 'PRIVATE-OWNER-22', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1022_notes', 'prop_demo_1022', 'internal_notes', 'PRIVATE-NOTES-22', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'prop_demo_1023', 'PROP-1023', 'usr_seller_2', 'usr_seller_2', 'development-land', 'development-land', 'development',
  'PRIVATE-TITLE-23', 'উন্নয়ন উপযোগী জমি (JV), 11 কাঠা, বায়েজিদ বোস্তামী', 'Chattogram', 'Chattogram', 'Bayazid', 'বায়েজিদ বোস্তামী', 'bayazid',
  'PRIVATE-BLOCK-23', 'PRIVATE-ROAD-23', 'PRIVATE-SECTOR-23', 'PRIVATE-ADDRESS-23, Block-23, Road-23, বায়েজিদ বোস্তামী',
  11, 'katha', 7920, 33000000, 'total', 1, 7777777,
  'চট্টগ্রামের অভিজাত বায়েজিদ বোস্তামী এলাকায় অবস্থিত আকর্ষণীয় এবং নিষ্কন্টক প্রপার্টি। সর্বাধুনিক নাগরিক সুবিধা ও প্রশস্ত যোগাযোগ ব্যবস্থা সম্বলিত।', 40, 'দক্ষিণমুখী', 1, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'unverified', 'PRIVATE-NOTE-23', 'PRIVATE-NOTES-23', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'pending_review', strftime('%s','now') * 1000 - 82800000, strftime('%s','now') * 1000, NULL
);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1023_owner', 'prop_demo_1023', 'owner_name', 'PRIVATE-OWNER-23', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1023_notes', 'prop_demo_1023', 'internal_notes', 'PRIVATE-NOTES-23', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'prop_demo_1024', 'PROP-1024', 'usr_seller_1', 'usr_agent_epic', 'developer-project', 'developer-project', 'sale',
  'PRIVATE-TITLE-24', 'ডেভেলপার প্রকল্প, 2400 বর্গফুট, মুরাদপুর', 'Chattogram', 'Chattogram', 'Panchlaish', 'মুরাদপুর', 'muradpur',
  'PRIVATE-BLOCK-24', 'PRIVATE-ROAD-24', 'PRIVATE-SECTOR-24', 'PRIVATE-ADDRESS-24, Block-24, Road-24, মুরাদপুর',
  2400, 'sqft', 2400, 15600000, 'total', 1, 7777777,
  'চট্টগ্রামের অভিজাত মুরাদপুর এলাকায় অবস্থিত আকর্ষণীয় এবং নিষ্কন্টক প্রপার্টি। সর্বাধুনিক নাগরিক সুবিধা ও প্রশস্ত যোগাযোগ ব্যবস্থা সম্বলিত।', 40, 'দক্ষিণমুখী', 0, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'unverified', 'PRIVATE-NOTE-24', 'PRIVATE-NOTES-24', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'pending_review', strftime('%s','now') * 1000 - 86400000, strftime('%s','now') * 1000, NULL
);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1024_owner', 'prop_demo_1024', 'owner_name', 'PRIVATE-OWNER-24', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1024_notes', 'prop_demo_1024', 'internal_notes', 'PRIVATE-NOTES-24', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'prop_demo_1025', 'PROP-1025', 'usr_seller_2', 'usr_agent_bti', 'land', 'land', 'sale',
  'PRIVATE-TITLE-25', 'জমি, 5 কাঠা, আগ্রাবাদ সি/এ', 'Chattogram', 'Chattogram', 'Double Mooring', 'আগ্রাবাদ সি/এ', 'agrabad',
  'PRIVATE-BLOCK-25', 'PRIVATE-ROAD-25', 'PRIVATE-SECTOR-25', 'PRIVATE-ADDRESS-25, Block-25, Road-25, আগ্রাবাদ সি/এ',
  5, 'katha', 3600, 15000000, 'total', 1, 7777777,
  'চট্টগ্রামের অভিজাত আগ্রাবাদ সি/এ এলাকায় অবস্থিত আকর্ষণীয় এবং নিষ্কন্টক প্রপার্টি। সর্বাধুনিক নাগরিক সুবিধা ও প্রশস্ত যোগাযোগ ব্যবস্থা সম্বলিত।', 40, 'দক্ষিণমুখী', 1, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'unverified', 'PRIVATE-NOTE-25', 'PRIVATE-NOTES-25', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'pending_review', strftime('%s','now') * 1000 - 90000000, strftime('%s','now') * 1000, NULL
);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1025_owner', 'prop_demo_1025', 'owner_name', 'PRIVATE-OWNER-25', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1025_notes', 'prop_demo_1025', 'internal_notes', 'PRIVATE-NOTES-25', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'prop_demo_1026', 'PROP-1026', 'usr_seller_1', 'usr_seller_1', 'residential-plot', 'residential-plot', 'sale',
  'PRIVATE-TITLE-26', 'আবাসিক প্লট, 6 কাঠা, জিইসি মোড়', 'Chattogram', 'Chattogram', 'Panchlaish', 'জিইসি মোড়', 'gec-circle',
  'PRIVATE-BLOCK-26', 'PRIVATE-ROAD-26', 'PRIVATE-SECTOR-26', 'PRIVATE-ADDRESS-26, Block-26, Road-26, জিইসি মোড়',
  6, 'katha', 4320, 18000000, 'total', 1, 7777777,
  'চট্টগ্রামের অভিজাত জিইসি মোড় এলাকায় অবস্থিত আকর্ষণীয় এবং নিষ্কন্টক প্রপার্টি। সর্বাধুনিক নাগরিক সুবিধা ও প্রশস্ত যোগাযোগ ব্যবস্থা সম্বলিত।', 40, 'দক্ষিণমুখী', 0, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'unverified', 'PRIVATE-NOTE-26', 'PRIVATE-NOTES-26', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'pending_review', strftime('%s','now') * 1000 - 93600000, strftime('%s','now') * 1000, NULL
);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1026_owner', 'prop_demo_1026', 'owner_name', 'PRIVATE-OWNER-26', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1026_notes', 'prop_demo_1026', 'internal_notes', 'PRIVATE-NOTES-26', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'prop_demo_1027', 'PROP-1027', 'usr_seller_2', 'usr_agent_epic', 'commercial-plot', 'commercial-plot', 'sale',
  'PRIVATE-TITLE-27', 'বাণিজ্যিক প্লট, 7 কাঠা, খুলশী', 'Chattogram', 'Chattogram', 'Khulshi', 'খুলশী', 'khulshi',
  'PRIVATE-BLOCK-27', 'PRIVATE-ROAD-27', 'PRIVATE-SECTOR-27', 'PRIVATE-ADDRESS-27, Block-27, Road-27, খুলশী',
  7, 'katha', 5040, 21000000, 'total', 1, 7777777,
  'চট্টগ্রামের অভিজাত খুলশী এলাকায় অবস্থিত আকর্ষণীয় এবং নিষ্কন্টক প্রপার্টি। সর্বাধুনিক নাগরিক সুবিধা ও প্রশস্ত যোগাযোগ ব্যবস্থা সম্বলিত।', 40, 'দক্ষিণমুখী', 1, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'unverified', 'PRIVATE-NOTE-27', 'PRIVATE-NOTES-27', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'rejected', strftime('%s','now') * 1000 - 97200000, strftime('%s','now') * 1000, NULL
);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1027_owner', 'prop_demo_1027', 'owner_name', 'PRIVATE-OWNER-27', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1027_notes', 'prop_demo_1027', 'internal_notes', 'PRIVATE-NOTES-27', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'prop_demo_1028', 'PROP-1028', 'usr_seller_1', 'usr_agent_bti', 'apartment', 'apartment', 'sale',
  'PRIVATE-TITLE-28', 'ফ্ল্যাট / অ্যাপার্টমেন্ট, 2600 বর্গফুট, দক্ষিণ খুলশী', 'Chattogram', 'Chattogram', 'Khulshi', 'দক্ষিণ খুলশী', 'south-khulshi',
  'PRIVATE-BLOCK-28', 'PRIVATE-ROAD-28', 'PRIVATE-SECTOR-28', 'PRIVATE-ADDRESS-28, Block-28, Road-28, দক্ষিণ খুলশী',
  2600, 'sqft', 2600, 16900000, 'total', 1, 7777777,
  'চট্টগ্রামের অভিজাত দক্ষিণ খুলশী এলাকায় অবস্থিত আকর্ষণীয় এবং নিষ্কন্টক প্রপার্টি। সর্বাধুনিক নাগরিক সুবিধা ও প্রশস্ত যোগাযোগ ব্যবস্থা সম্বলিত।', 40, 'দক্ষিণমুখী', 0, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'unverified', 'PRIVATE-NOTE-28', 'PRIVATE-NOTES-28', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'rejected', strftime('%s','now') * 1000 - 100800000, strftime('%s','now') * 1000, NULL
);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1028_owner', 'prop_demo_1028', 'owner_name', 'PRIVATE-OWNER-28', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1028_notes', 'prop_demo_1028', 'internal_notes', 'PRIVATE-NOTES-28', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'prop_demo_1029', 'PROP-1029', 'usr_seller_2', 'usr_seller_2', 'residential-building', 'residential-building', 'sale',
  'PRIVATE-TITLE-29', 'আবাসিক ভবন, 2650 বর্গফুট, নাসিরাবাদ হাউজিং সোসাইটি', 'Chattogram', 'Chattogram', 'Panchlaish', 'নাসিরাবাদ হাউজিং সোসাইটি', 'nasirabad',
  'PRIVATE-BLOCK-29', 'PRIVATE-ROAD-29', 'PRIVATE-SECTOR-29', 'PRIVATE-ADDRESS-29, Block-29, Road-29, নাসিরাবাদ হাউজিং সোসাইটি',
  2650, 'sqft', 2650, 17225000, 'total', 1, 7777777,
  'চট্টগ্রামের অভিজাত নাসিরাবাদ হাউজিং সোসাইটি এলাকায় অবস্থিত আকর্ষণীয় এবং নিষ্কন্টক প্রপার্টি। সর্বাধুনিক নাগরিক সুবিধা ও প্রশস্ত যোগাযোগ ব্যবস্থা সম্বলিত।', 40, 'দক্ষিণমুখী', 1, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'unverified', 'PRIVATE-NOTE-29', 'PRIVATE-NOTES-29', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'sold', strftime('%s','now') * 1000 - 104400000, strftime('%s','now') * 1000, NULL
);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1029_owner', 'prop_demo_1029', 'owner_name', 'PRIVATE-OWNER-29', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1029_notes', 'prop_demo_1029', 'internal_notes', 'PRIVATE-NOTES-29', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'prop_demo_1030', 'PROP-1030', 'usr_seller_1', 'usr_agent_epic', 'commercial-building', 'commercial-building', 'sale',
  'PRIVATE-TITLE-30', 'বাণিজ্যিক ভবন, 2700 বর্গফুট, পাঁচলাইশ আ/এ', 'Chattogram', 'Chattogram', 'Panchlaish', 'পাঁচলাইশ আ/এ', 'panchlaish',
  'PRIVATE-BLOCK-30', 'PRIVATE-ROAD-30', 'PRIVATE-SECTOR-30', 'PRIVATE-ADDRESS-30, Block-30, Road-30, পাঁচলাইশ আ/এ',
  2700, 'sqft', 2700, 17550000, 'total', 1, 7777777,
  'চট্টগ্রামের অভিজাত পাঁচলাইশ আ/এ এলাকায় অবস্থিত আকর্ষণীয় এবং নিষ্কন্টক প্রপার্টি। সর্বাধুনিক নাগরিক সুবিধা ও প্রশস্ত যোগাযোগ ব্যবস্থা সম্বলিত।', 40, 'দক্ষিণমুখী', 0, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'unverified', 'PRIVATE-NOTE-30', 'PRIVATE-NOTES-30', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'archived', strftime('%s','now') * 1000 - 108000000, strftime('%s','now') * 1000, strftime('%s','now') * 1000
);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1030_owner', 'prop_demo_1030', 'owner_name', 'PRIVATE-OWNER-30', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('pfv_prop_demo_1030_notes', 'prop_demo_1030', 'internal_notes', 'PRIVATE-NOTES-30', 'string', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);

-- ============================================================================
-- 3. BUYER REQUIREMENTS (12 REQUIREMENTS)
-- ============================================================================
INSERT OR REPLACE INTO buyer_requirements (
  id, display_id, buyer_id, category, category_id, areas, budget_mode, budget_min, budget_max,
  size_mode, size_min, size_max, size_unit, size_min_sqft, size_max_sqft, road_width_min,
  features, timeline, comments, status, created_at, updated_at
) VALUES (
  'breq_demo_501', 'REQ-B-501', 'usr_buyer_2', 'land', 'land', '["agrabad","gec-circle"]', 'range', 6000000, 9000000,
  'range', 4, 10, 'katha', 2880, 7200, 30,
  'লিফট, জেনারেটর ব্যাকআপ, পার্কিং', '৩ মাসের মধ্যে', 'PRIVATE-COMMENTS-1', 'approved', strftime('%s','now') * 1000 - 7200000, strftime('%s','now') * 1000
);
INSERT OR REPLACE INTO buyer_requirements (
  id, display_id, buyer_id, category, category_id, areas, budget_mode, budget_min, budget_max,
  size_mode, size_min, size_max, size_unit, size_min_sqft, size_max_sqft, road_width_min,
  features, timeline, comments, status, created_at, updated_at
) VALUES (
  'breq_demo_502', 'REQ-B-502', 'usr_buyer_1', 'residential-plot', 'residential-plot', '["gec-circle","khulshi"]', 'range', 7000000, 10500000,
  'range', 4, 10, 'katha', 2880, 7200, 30,
  'লিফট, জেনারেটর ব্যাকআপ, পার্কিং', '৩ মাসের মধ্যে', 'PRIVATE-COMMENTS-2', 'approved', strftime('%s','now') * 1000 - 14400000, strftime('%s','now') * 1000
);
INSERT OR REPLACE INTO buyer_requirements (
  id, display_id, buyer_id, category, category_id, areas, budget_mode, budget_min, budget_max,
  size_mode, size_min, size_max, size_unit, size_min_sqft, size_max_sqft, road_width_min,
  features, timeline, comments, status, created_at, updated_at
) VALUES (
  'breq_demo_503', 'REQ-B-503', 'usr_buyer_2', 'commercial-plot', 'commercial-plot', '["khulshi","south-khulshi"]', 'range', 8000000, 12000000,
  'range', 4, 10, 'katha', 2880, 7200, 30,
  'লিফট, জেনারেটর ব্যাকআপ, পার্কিং', '৩ মাসের মধ্যে', 'PRIVATE-COMMENTS-3', 'approved', strftime('%s','now') * 1000 - 21600000, strftime('%s','now') * 1000
);
INSERT OR REPLACE INTO buyer_requirements (
  id, display_id, buyer_id, category, category_id, areas, budget_mode, budget_min, budget_max,
  size_mode, size_min, size_max, size_unit, size_min_sqft, size_max_sqft, road_width_min,
  features, timeline, comments, status, created_at, updated_at
) VALUES (
  'breq_demo_504', 'REQ-B-504', 'usr_buyer_1', 'apartment', 'apartment', '["south-khulshi","nasirabad"]', 'range', 9000000, 13500000,
  'range', 1000, 2500, 'sqft', 1000, 2500, 30,
  'লিফট, জেনারেটর ব্যাকআপ, পার্কিং', '৩ মাসের মধ্যে', 'PRIVATE-COMMENTS-4', 'approved', strftime('%s','now') * 1000 - 28800000, strftime('%s','now') * 1000
);
INSERT OR REPLACE INTO buyer_requirements (
  id, display_id, buyer_id, category, category_id, areas, budget_mode, budget_min, budget_max,
  size_mode, size_min, size_max, size_unit, size_min_sqft, size_max_sqft, road_width_min,
  features, timeline, comments, status, created_at, updated_at
) VALUES (
  'breq_demo_505', 'REQ-B-505', 'usr_buyer_2', 'residential-building', 'residential-building', '["nasirabad","panchlaish"]', 'range', 10000000, 15000000,
  'range', 1000, 2500, 'sqft', 1000, 2500, 30,
  'লিফট, জেনারেটর ব্যাকআপ, পার্কিং', '৩ মাসের মধ্যে', 'PRIVATE-COMMENTS-5', 'approved', strftime('%s','now') * 1000 - 36000000, strftime('%s','now') * 1000
);
INSERT OR REPLACE INTO buyer_requirements (
  id, display_id, buyer_id, category, category_id, areas, budget_mode, budget_min, budget_max,
  size_mode, size_min, size_max, size_unit, size_min_sqft, size_max_sqft, road_width_min,
  features, timeline, comments, status, created_at, updated_at
) VALUES (
  'breq_demo_506', 'REQ-B-506', 'usr_buyer_1', 'commercial-building', 'commercial-building', '["panchlaish","halishahar"]', 'range', 11000000, 16500000,
  'range', 1000, 2500, 'sqft', 1000, 2500, 30,
  'লিফট, জেনারেটর ব্যাকআপ, পার্কিং', '৩ মাসের মধ্যে', 'PRIVATE-COMMENTS-6', 'approved', strftime('%s','now') * 1000 - 43200000, strftime('%s','now') * 1000
);
INSERT OR REPLACE INTO buyer_requirements (
  id, display_id, buyer_id, category, category_id, areas, budget_mode, budget_min, budget_max,
  size_mode, size_min, size_max, size_unit, size_min_sqft, size_max_sqft, road_width_min,
  features, timeline, comments, status, created_at, updated_at
) VALUES (
  'breq_demo_507', 'REQ-B-507', 'usr_buyer_2', 'development-land', 'development-land', '["halishahar","chawkbazar"]', 'range', 12000000, 18000000,
  'range', 4, 10, 'katha', 2880, 7200, 30,
  'লিফট, জেনারেটর ব্যাকআপ, পার্কিং', '৩ মাসের মধ্যে', 'PRIVATE-COMMENTS-7', 'approved', strftime('%s','now') * 1000 - 50400000, strftime('%s','now') * 1000
);
INSERT OR REPLACE INTO buyer_requirements (
  id, display_id, buyer_id, category, category_id, areas, budget_mode, budget_min, budget_max,
  size_mode, size_min, size_max, size_unit, size_min_sqft, size_max_sqft, road_width_min,
  features, timeline, comments, status, created_at, updated_at
) VALUES (
  'breq_demo_508', 'REQ-B-508', 'usr_buyer_1', 'developer-project', 'developer-project', '["chawkbazar","chandgaon"]', 'range', 13000000, 19500000,
  'range', 1000, 2500, 'sqft', 1000, 2500, 30,
  'লিফট, জেনারেটর ব্যাকআপ, পার্কিং', '৩ মাসের মধ্যে', 'PRIVATE-COMMENTS-8', 'approved', strftime('%s','now') * 1000 - 57600000, strftime('%s','now') * 1000
);
INSERT OR REPLACE INTO buyer_requirements (
  id, display_id, buyer_id, category, category_id, areas, budget_mode, budget_min, budget_max,
  size_mode, size_min, size_max, size_unit, size_min_sqft, size_max_sqft, road_width_min,
  features, timeline, comments, status, created_at, updated_at
) VALUES (
  'breq_demo_509', 'REQ-B-509', 'usr_buyer_2', 'land', 'land', '["chandgaon","kotwali"]', 'range', 14000000, 21000000,
  'range', 4, 10, 'katha', 2880, 7200, 30,
  'লিফট, জেনারেটর ব্যাকআপ, পার্কিং', '৩ মাসের মধ্যে', 'PRIVATE-COMMENTS-9', 'approved', strftime('%s','now') * 1000 - 64800000, strftime('%s','now') * 1000
);
INSERT OR REPLACE INTO buyer_requirements (
  id, display_id, buyer_id, category, category_id, areas, budget_mode, budget_min, budget_max,
  size_mode, size_min, size_max, size_unit, size_min_sqft, size_max_sqft, road_width_min,
  features, timeline, comments, status, created_at, updated_at
) VALUES (
  'breq_demo_510', 'REQ-B-510', 'usr_buyer_1', 'residential-plot', 'residential-plot', '["kotwali","bayazid"]', 'range', 15000000, 22500000,
  'range', 4, 10, 'katha', 2880, 7200, 30,
  'লিফট, জেনারেটর ব্যাকআপ, পার্কিং', '৩ মাসের মধ্যে', 'PRIVATE-COMMENTS-10', 'pending_review', strftime('%s','now') * 1000 - 72000000, strftime('%s','now') * 1000
);
INSERT OR REPLACE INTO buyer_requirements (
  id, display_id, buyer_id, category, category_id, areas, budget_mode, budget_min, budget_max,
  size_mode, size_min, size_max, size_unit, size_min_sqft, size_max_sqft, road_width_min,
  features, timeline, comments, status, created_at, updated_at
) VALUES (
  'breq_demo_511', 'REQ-B-511', 'usr_buyer_2', 'commercial-plot', 'commercial-plot', '["bayazid","muradpur"]', 'range', 16000000, 24000000,
  'range', 4, 10, 'katha', 2880, 7200, 30,
  'লিফট, জেনারেটর ব্যাকআপ, পার্কিং', '৩ মাসের মধ্যে', 'PRIVATE-COMMENTS-11', 'pending_review', strftime('%s','now') * 1000 - 79200000, strftime('%s','now') * 1000
);
INSERT OR REPLACE INTO buyer_requirements (
  id, display_id, buyer_id, category, category_id, areas, budget_mode, budget_min, budget_max,
  size_mode, size_min, size_max, size_unit, size_min_sqft, size_max_sqft, road_width_min,
  features, timeline, comments, status, created_at, updated_at
) VALUES (
  'breq_demo_512', 'REQ-B-512', 'usr_buyer_1', 'apartment', 'apartment', '["muradpur","agrabad"]', 'range', 17000000, 25500000,
  'range', 1000, 2500, 'sqft', 1000, 2500, 30,
  'লিফট, জেনারেটর ব্যাকআপ, পার্কিং', '৩ মাসের মধ্যে', 'PRIVATE-COMMENTS-12', 'pending_review', strftime('%s','now') * 1000 - 86400000, strftime('%s','now') * 1000
);

-- ============================================================================
-- 4. DEVELOPER REQUIREMENTS (4 REQUIREMENTS)
-- ============================================================================
INSERT OR REPLACE INTO developer_requirements (
  id, display_id, developer_id, company_name, areas, size_min, size_max, size_unit,
  size_min_sqft, size_max_sqft, road_width_min, frontage_min, land_type, ratio,
  owner_terms, legal_needs, status, created_at, updated_at
) VALUES (
  'dreq_demo_201', 'REQ-D-201', 'usr_dev_1', 'Chattogram Bay Developments Ltd.', '["gec-circle","khulshi"]',
  12, 35, 'katha', 8640, 25200, 40, 60,
  'আবাসিক বা বাণিজ্যিক প্লট', '50:50', 'PRIVATE-TERMS-1', 'ক্লিয়ার টাইটেল ও রাজউক/সিডিএ প্ল্যান পাস', 'approved', strftime('%s','now') * 1000 - 14400000, strftime('%s','now') * 1000
);
INSERT OR REPLACE INTO developer_requirements (
  id, display_id, developer_id, company_name, areas, size_min, size_max, size_unit,
  size_min_sqft, size_max_sqft, road_width_min, frontage_min, land_type, ratio,
  owner_terms, legal_needs, status, created_at, updated_at
) VALUES (
  'dreq_demo_202', 'REQ-D-202', 'usr_dev_1', 'Chattogram Bay Developments Ltd.', '["khulshi","south-khulshi"]',
  14, 40, 'katha', 10080, 28800, 40, 60,
  'আবাসিক বা বাণিজ্যিক প্লট', '50:50', 'PRIVATE-TERMS-2', 'ক্লিয়ার টাইটেল ও রাজউক/সিডিএ প্ল্যান পাস', 'approved', strftime('%s','now') * 1000 - 28800000, strftime('%s','now') * 1000
);
INSERT OR REPLACE INTO developer_requirements (
  id, display_id, developer_id, company_name, areas, size_min, size_max, size_unit,
  size_min_sqft, size_max_sqft, road_width_min, frontage_min, land_type, ratio,
  owner_terms, legal_needs, status, created_at, updated_at
) VALUES (
  'dreq_demo_203', 'REQ-D-203', 'usr_dev_1', 'Chattogram Bay Developments Ltd.', '["south-khulshi","nasirabad"]',
  16, 45, 'katha', 11520, 32400, 40, 60,
  'আবাসিক বা বাণিজ্যিক প্লট', '50:50', 'PRIVATE-TERMS-3', 'ক্লিয়ার টাইটেল ও রাজউক/সিডিএ প্ল্যান পাস', 'approved', strftime('%s','now') * 1000 - 43200000, strftime('%s','now') * 1000
);
INSERT OR REPLACE INTO developer_requirements (
  id, display_id, developer_id, company_name, areas, size_min, size_max, size_unit,
  size_min_sqft, size_max_sqft, road_width_min, frontage_min, land_type, ratio,
  owner_terms, legal_needs, status, created_at, updated_at
) VALUES (
  'dreq_demo_204', 'REQ-D-204', 'usr_dev_1', 'Chattogram Bay Developments Ltd.', '["nasirabad","panchlaish"]',
  18, 50, 'katha', 12960, 36000, 40, 60,
  'আবাসিক বা বাণিজ্যিক প্লট', '50:50', 'PRIVATE-TERMS-4', 'ক্লিয়ার টাইটেল ও রাজউক/সিডিএ প্ল্যান পাস', 'pending_review', strftime('%s','now') * 1000 - 57600000, strftime('%s','now') * 1000
);

-- ============================================================================
-- 5. MATCHES (EXACT & PARTIAL)
-- ============================================================================
INSERT OR REPLACE INTO matches (id, kind, requirement_id, property_id, type, score, status, review_note, created_at, updated_at) VALUES
  ('match_demo_1', 'buyer_property', 'breq_demo_501', 'prop_demo_1001', 'exact', 95, 'approved', 'লোকেশন এবং বাজেট শতভাগ মিলে গেছে', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('match_demo_2', 'buyer_property', 'breq_demo_502', 'prop_demo_1002', 'partial', 80, 'new', 'বাজেট সামঞ্জস্যপূর্ণ, সাইজ কিছুটা বড়', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('match_demo_3', 'buyer_property', 'breq_demo_503', 'prop_demo_1003', 'exact', 90, 'reviewed', 'অ্যাডমিন প্রাথমিক পর্যালোচনা সম্পন্ন করেছেন', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('match_demo_4', 'developer_land', 'dreq_demo_201', 'prop_demo_1007', 'exact', 98, 'approved', 'জেভি প্রজেক্টের জন্য উপযুক্ত লোকেশন ও রোড উইডথ', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('match_demo_5', 'developer_land', 'dreq_demo_202', 'prop_demo_1015', 'partial', 75, 'new', 'রোড উইডথ অনুমোদনের অপেক্ষায়', strftime('%s','now') * 1000, strftime('%s','now') * 1000);

-- ============================================================================
-- 6. SITE VISITS & STATUS HISTORY (6 VISITS)
-- ============================================================================
INSERT OR REPLACE INTO visits (id, property_id, buyer_id, preferred_date, preferred_time, assigned_user_id, status, notes, feedback, created_at, updated_at) VALUES
    ('visit_demo_101', 'prop_demo_1001', 'usr_buyer_2', '2026-11-11', '11:00 AM', 'usr_agent_bti', 'requested', 'ক্লায়েন্ট সাইট সরাসরি দেখতে আগ্রহী', '', strftime('%s','now') * 1000 - 86400000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO visit_status_history (id, visit_id, old_status, new_status, changed_by_user_id, note, created_at, updated_at) VALUES
    ('vhist_demo_1', 'visit_demo_101', 'requested', 'requested', 'usr_admin_master', 'স্ট্যাটাস আপডেট করা হয়েছে: requested', strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO visits (id, property_id, buyer_id, preferred_date, preferred_time, assigned_user_id, status, notes, feedback, created_at, updated_at) VALUES
    ('visit_demo_102', 'prop_demo_1002', 'usr_buyer_1', '2026-11-12', '11:00 AM', 'usr_agent_epic', 'confirmed', 'ক্লায়েন্ট সাইট সরাসরি দেখতে আগ্রহী', '', strftime('%s','now') * 1000 - 172800000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO visit_status_history (id, visit_id, old_status, new_status, changed_by_user_id, note, created_at, updated_at) VALUES
    ('vhist_demo_2', 'visit_demo_102', 'requested', 'confirmed', 'usr_admin_master', 'স্ট্যাটাস আপডেট করা হয়েছে: confirmed', strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO visits (id, property_id, buyer_id, preferred_date, preferred_time, assigned_user_id, status, notes, feedback, created_at, updated_at) VALUES
    ('visit_demo_103', 'prop_demo_1003', 'usr_buyer_2', '2026-11-13', '11:00 AM', 'usr_agent_bti', 'completed', 'ক্লায়েন্ট সাইট সরাসরি দেখতে আগ্রহী', 'ক্লায়েন্ট পছন্দ করেছেন এবং অফার পাঠাতে চান', strftime('%s','now') * 1000 - 259200000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO visit_status_history (id, visit_id, old_status, new_status, changed_by_user_id, note, created_at, updated_at) VALUES
    ('vhist_demo_3', 'visit_demo_103', 'requested', 'completed', 'usr_admin_master', 'স্ট্যাটাস আপডেট করা হয়েছে: completed', strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO visits (id, property_id, buyer_id, preferred_date, preferred_time, assigned_user_id, status, notes, feedback, created_at, updated_at) VALUES
    ('visit_demo_104', 'prop_demo_1004', 'usr_buyer_1', '2026-11-14', '11:00 AM', 'usr_agent_epic', 'rescheduled', 'ক্লায়েন্ট সাইট সরাসরি দেখতে আগ্রহী', '', strftime('%s','now') * 1000 - 345600000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO visit_status_history (id, visit_id, old_status, new_status, changed_by_user_id, note, created_at, updated_at) VALUES
    ('vhist_demo_4', 'visit_demo_104', 'requested', 'rescheduled', 'usr_admin_master', 'স্ট্যাটাস আপডেট করা হয়েছে: rescheduled', strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO visits (id, property_id, buyer_id, preferred_date, preferred_time, assigned_user_id, status, notes, feedback, created_at, updated_at) VALUES
    ('visit_demo_105', 'prop_demo_1005', 'usr_buyer_2', '2026-11-15', '11:00 AM', 'usr_agent_bti', 'cancelled', 'ক্লায়েন্ট সাইট সরাসরি দেখতে আগ্রহী', '', strftime('%s','now') * 1000 - 432000000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO visit_status_history (id, visit_id, old_status, new_status, changed_by_user_id, note, created_at, updated_at) VALUES
    ('vhist_demo_5', 'visit_demo_105', 'requested', 'cancelled', 'usr_admin_master', 'স্ট্যাটাস আপডেট করা হয়েছে: cancelled', strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO visits (id, property_id, buyer_id, preferred_date, preferred_time, assigned_user_id, status, notes, feedback, created_at, updated_at) VALUES
    ('visit_demo_106', 'prop_demo_1006', 'usr_buyer_1', '2026-11-16', '11:00 AM', 'usr_agent_epic', 'no_show', 'ক্লায়েন্ট সাইট সরাসরি দেখতে আগ্রহী', '', strftime('%s','now') * 1000 - 518400000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO visit_status_history (id, visit_id, old_status, new_status, changed_by_user_id, note, created_at, updated_at) VALUES
    ('vhist_demo_6', 'visit_demo_106', 'requested', 'no_show', 'usr_admin_master', 'স্ট্যাটাস আপডেট করা হয়েছে: no_show', strftime('%s','now') * 1000, strftime('%s','now') * 1000);

-- ============================================================================
-- 7. OFFERS & DEALS (3 DEALS WITH STATUS HISTORY)
-- ============================================================================
INSERT OR REPLACE INTO offers (id, property_id, buyer_id, proposed_price, counter_offer, notes, status, offer_date, created_at, updated_at) VALUES
  ('offer_demo_1', 'prop_demo_1001', 'usr_buyer_1', 11500000, 12000000, 'প্রাথমিক অফার জমা দেওয়া হয়েছে', 'accepted', '2026-10-25', strftime('%s','now') * 1000 - 864000000, strftime('%s','now') * 1000),
  ('offer_demo_2', 'prop_demo_1002', 'usr_buyer_2', 9000000, 9500000, 'দরদাম চলছে', 'countered', '2026-10-28', strftime('%s','now') * 1000 - 432000000, strftime('%s','now') * 1000),
  ('offer_demo_3', 'prop_demo_1003', 'usr_buyer_1', 14000000, NULL, 'নতুন অফার', 'submitted', '2026-11-01', strftime('%s','now') * 1000 - 86400000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO deals (id, property_id, buyer_id, status, final_price, closing_date, notes, created_at, updated_at) VALUES
  ('deal_demo_1', 'prop_demo_1001', 'usr_buyer_1', 'completed', 12000000, '2026-10-30', 'রেজিস্ট্রেশন ও হস্তান্তর সফলভাবে সম্পন্ন', strftime('%s','now') * 1000 - 500000000, strftime('%s','now') * 1000),
  ('deal_demo_2', 'prop_demo_1004', 'usr_buyer_2', 'document_verification', 16500000, '2026-11-15', 'খতিয়ান ও নামজারি যাছাই চলছে', strftime('%s','now') * 1000 - 200000000, strftime('%s','now') * 1000),
  ('deal_demo_3', 'prop_demo_1005', 'usr_buyer_1', 'negotiation', 21000000, '2026-11-20', 'মূল্য ও পেমেন্ট শিডিউল নিয়ে আলোচনা চলমান', strftime('%s','now') * 1000 - 100000000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO deal_status_history (id, deal_id, old_status, new_status, changed_by_user_id, notes, created_at, updated_at) VALUES
  ('dhist_demo_1', 'deal_demo_1', 'agreement_drafting', 'completed', 'usr_admin_master', 'চুক্তি স্বাক্ষর ও মূল্য পরিশোধ সম্পন্ন', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('dhist_demo_2', 'deal_demo_2', 'booking_pending', 'document_verification', 'usr_admin_master', 'কাগজপত্র যাছাইয়ের জন্য পাঠানো হয়েছে', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('dhist_demo_3', 'deal_demo_3', 'pending', 'negotiation', 'usr_admin_master', 'ক্রেতা ও বিক্রেতার মাঝে মধ্যস্থতা শুরু', strftime('%s','now') * 1000, strftime('%s','now') * 1000);

-- ============================================================================
-- 8. NOTIFICATIONS, SMS LOGS & AUDIT LOGS
-- ============================================================================
INSERT OR REPLACE INTO notifications (id, user_id, event, title, body, created_at, updated_at) VALUES
  ('notif_demo_1', 'usr_buyer_1', 'match_found', 'নতুন ম্যাচ পাওয়া গেছে', 'আপনার আবাসন চাহিদার সাথে মিলে এমন ১টি নতুন প্রপার্টি তালিকাভুক্ত হয়েছে।', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('notif_demo_2', 'usr_seller_1', 'visit_requested', 'সাইট ভিজিট অনুরোধ', 'আপনার আগ্রাবাদের প্রপার্টিতে ১ জন ক্রেতা ভিজিট অনুরোধ করেছেন।', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('notif_demo_3', 'usr_agent_epic', 'visit_assigned', 'ভিজিট অ্যাসাইন করা হয়েছে', 'আপনাকে আগ্রাবাদ প্লটের একটি সাইট ভিজিটে দায়িত্ব দেওয়া হয়েছে।', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('notif_demo_4', 'usr_dev_1', 'land_matched', 'উন্নয়ন উপযোগী জমি ম্যাচ', 'দক্ষিণ খুলশীতে ১২ কাঠার একটি জমি আপনার চাহিদার সাথে মিলেছে।', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('notif_demo_5', 'usr_admin_master', 'deal_created', 'নতুন ডিল শুরু হয়েছে', 'PROP-1001 এ নতুন ডিল নেগোসিয়েশন পর্যায়ে রয়েছে।', strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO sms_logs (id, recipient, event, message_masked, status, failure_reason, retry_count, sent_at, created_at, updated_at) VALUES
  ('sms_demo_1', '+8801300000001', 'login_pin', 'আপনার PropertyDesk লগইন পিন ******। এটি কারও সাথে শেয়ার করবেন না।', 'sent', NULL, 0, strftime('%s','now') * 1000 - 3600000, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('sms_demo_2', '+8801300000003', 'property_approved', 'আপনার প্রপার্টি (PROP-1001) সফলভাবে যাচাই ও সক্রিয় করা হয়েছে।', 'queued', NULL, 0, NULL, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('sms_demo_3', '+8801300000005', 'visit_alert', 'আপনার একটি সাইট পরিদর্শনের সময়সূচি আগামী কাল নির্ধারিত আছে।', 'failed', 'Network timeout from SMS gateway', 2, NULL, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO audit_logs (id, user_id, action, record_type, record_id, updated_value, ip_address, created_at, updated_at) VALUES
  ('audit_demo_1', 'usr_admin_master', 'PROPERTY_APPROVED', 'property', 'prop_demo_1001', '{"status":"active","verification_status":"verified"}', '127.0.0.1', strftime('%s','now') * 1000 - 10000000, strftime('%s','now') * 1000),
  ('audit_demo_2', 'usr_admin_master', 'DEAL_STATUS_CHANGE', 'deal', 'deal_demo_1', '{"status":"completed"}', '127.0.0.1', strftime('%s','now') * 1000 - 5000000, strftime('%s','now') * 1000),
  ('audit_demo_3', 'usr_seller_1', 'PROPERTY_POSTED', 'property', 'prop_demo_1003', '{"purpose":"sale","category":"apartment"}', '127.0.0.1', strftime('%s','now') * 1000 - 2000000, strftime('%s','now') * 1000);

-- ============================================================================
-- 9. WISHLIST & VIEW HISTORY
-- ============================================================================
INSERT OR REPLACE INTO wishlist (id, user_id, property_id, created_at, updated_at) VALUES
  ('wish_demo_1', 'usr_buyer_1', 'prop_demo_1001', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('wish_demo_2', 'usr_buyer_1', 'prop_demo_1002', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('wish_demo_3', 'usr_buyer_2', 'prop_demo_1003', strftime('%s','now') * 1000, strftime('%s','now') * 1000);
INSERT OR REPLACE INTO view_history (id, user_id, property_id, viewed_at, created_at, updated_at) VALUES
  ('view_demo_1', 'usr_buyer_1', 'prop_demo_1001', strftime('%s','now') * 1000, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('view_demo_2', 'usr_buyer_1', 'prop_demo_1002', strftime('%s','now') * 1000, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('view_demo_3', 'usr_buyer_1', 'prop_demo_1003', strftime('%s','now') * 1000, strftime('%s','now') * 1000, strftime('%s','now') * 1000);
-- ============================================================================
-- 10. PROPERTYDESK BRANDING & CONTACT SETTINGS
-- ============================================================================
INSERT OR REPLACE INTO settings (id, key, value, description, category, created_at, updated_at) VALUES
  ('set_site_title_bn', 'site_title_bn', '??????????????', 'Bangla Site Title', 'branding', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('set_site_title_en', 'site_title_en', 'PropertyDesk', 'English Site Title', 'branding', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('set_site_tagline_bn', 'site_tagline_bn', '????????? ?????-??????? ? ??????????? ??????? ????????????', 'Bangla Tagline', 'branding', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('set_site_tagline_en', 'site_tagline_en', 'An integrated platform for property buying, selling, and handover.', 'English Tagline', 'branding', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('set_whatsapp', 'whatsapp_number', '+8801788326333', 'Support WhatsApp', 'contact', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('set_phone', 'phone', '+8801788326333', 'Support Phone', 'contact', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('set_email', 'email', 'info@mehediit.com', 'Support Email', 'contact', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('set_office_addr', 'office_address', '???????, ?????????, ?????????', 'Demo Office Address', 'contact', strftime('%s','now') * 1000, strftime('%s','now') * 1000);

-- ============================================================================
-- 11. DUAL-AGENT CRM DEMO DATA (PARTNER COMPANIES, CONTACTS, PROJECTS, SUB-AGENTS)
-- ============================================================================
INSERT OR REPLACE INTO partner_companies (id, name, address, area, phone, website, notes, is_active, created_at, updated_at) VALUES
  ('pcomp_demo_1', 'Bayview Developments Ltd.', 'Agrabad Commercial Area, Chattogram', 'agrabad', '+8801711223344', 'https://mehediit.com', 'Premier JV & commercial tower partner', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('pcomp_demo_2', 'Chattogram Urban Homes', 'GEC Circle, Chattogram', 'gec-circle', '+8801711223355', 'https://mehediit.com', 'Residential apartment & plot specialist', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);

INSERT OR REPLACE INTO partner_contacts (id, company_id, name, designation, mobile, whatsapp, email, notes, created_at, updated_at) VALUES
  ('pcon_demo_1', 'pcomp_demo_1', 'Tareq Mahmud', 'Head of Land Acquisition', '+8801711223344', '+8801711223344', 'tareq@example.com', 'Handles South Khulshi & Agrabad JV deals', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('pcon_demo_2', 'pcomp_demo_2', 'Farhana Yasmin', 'Senior Sales Manager', '+8801711223355', '+8801711223355', 'farhana@example.com', 'Handles GEC & Nasirabad residential flats', strftime('%s','now') * 1000, strftime('%s','now') * 1000);

INSERT OR REPLACE INTO partner_projects (id, company_id, contact_id, name, location, category, price_terms, commission_terms, status, created_at, updated_at) VALUES
  ('pproj_demo_1', 'pcomp_demo_1', 'pcon_demo_1', 'Bayview Harbor Tower', 'Agrabad C/A', 'commercial-building', '14,500 BDT / sqft', '2% Standard', 'active', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('pproj_demo_2', 'pcomp_demo_2', 'pcon_demo_2', 'GEC Skyline Residences', 'GEC Circle', 'residential-flat', '9,200 BDT / sqft', '1.5% Standard', 'active', strftime('%s','now') * 1000, strftime('%s','now') * 1000);

INSERT OR REPLACE INTO sub_agents (id, name, mobile, whatsapp, working_area, specialty, assigned_leads, commission_notes, is_active, created_at, updated_at) VALUES
  ('sub_demo_1', 'Imran Hossain', '+8801811334455', '+8801811334455', 'Khulshi & Nasirabad', 'Residential Plots & JV Land', 'PROP-1003, REQ-B-502', '1% Split Commission', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('sub_demo_2', 'Nusrat Jahan', '+8801811334466', '+8801811334466', 'Chawkbazar & Panchlaish', 'Ready Flats & Commercial Floors', 'PROP-1002, REQ-B-501', '1.25% Split Commission', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);

INSERT OR REPLACE INTO agent_follow_ups (id, target_type, target_id, company_id, note, priority_status, next_follow_up_at, created_by, created_at) VALUES
  ('afup_demo_1', 'partner_contact', 'pcon_demo_1', 'pcomp_demo_1', 'Shared 12-katha South Khulshi JV brief; awaiting board feedback.', 'follow_up_today', strftime('%s','now') * 1000 + 86400000, 'usr_admin_master', strftime('%s','now') * 1000),
  ('afup_demo_2', 'sub_agent', 'sub_demo_1', NULL, 'Confirmed site visit schedule for PROP-1003 with buyer.', 'interested', strftime('%s','now') * 1000 + 172800000, 'usr_admin_master', strftime('%s','now') * 1000);

