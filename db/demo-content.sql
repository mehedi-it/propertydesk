-- LOCAL DEMO ONLY - NEVER APPLY TO PRODUCTION
-- Generated comprehensive demo dataset with DEMO-PRIVATE-<n> markers

-- ============================================================================
-- 1. USERS (5 AGENTS, 8 OWNERS, 5 BUYERS, 2 DEVELOPERS)
-- NOTE: Owners and agents have NO pin_credentials per SRS requirements.
-- ============================================================================
INSERT OR IGNORE INTO users (id, mobile, name, role, account_status, language, created_at, updated_at) VALUES ('demo_usr_agent_epic', '+8801311000001', 'আরিফুল ইসলাম (EPIC Agent)', 'agent', 'approved', 'bn', 1791025866701, 1791025866701);
INSERT OR IGNORE INTO agent_profiles (id, user_id, company_id, company_name, agent_license, experience_years, created_at, updated_at) VALUES ('demo_prof_demo_usr_agent_epic', 'demo_usr_agent_epic', 'comp_epic', 'EPIC Properties Limited', 'AGT-EPIC-2024', 6, 1791025866701, 1791025866701);
INSERT OR IGNORE INTO users (id, mobile, name, role, account_status, language, created_at, updated_at) VALUES ('demo_usr_agent_bti', '+8801311000002', 'মাহমুদ হাসান (BTI Agent)', 'agent', 'approved', 'bn', 1791025866701, 1791025866701);
INSERT OR IGNORE INTO agent_profiles (id, user_id, company_id, company_name, agent_license, experience_years, created_at, updated_at) VALUES ('demo_prof_demo_usr_agent_bti', 'demo_usr_agent_bti', 'comp_bti', 'Building Technology & Ideas (bti)', 'AGT-BTI-2024', 8, 1791025866701, 1791025866701);
INSERT OR IGNORE INTO users (id, mobile, name, role, account_status, language, created_at, updated_at) VALUES ('demo_usr_agent_cpdl', '+8801311000003', 'তানভীর মোরশেদ (CPDL Agent)', 'agent', 'approved', 'bn', 1791025866701, 1791025866701);
INSERT OR IGNORE INTO agent_profiles (id, user_id, company_id, company_name, agent_license, experience_years, created_at, updated_at) VALUES ('demo_prof_demo_usr_agent_cpdl', 'demo_usr_agent_cpdl', 'comp_cpdl', 'CPDL Real Estate', 'AGT-CPDL-2024', 5, 1791025866701, 1791025866701);
INSERT OR IGNORE INTO users (id, mobile, name, role, account_status, language, created_at, updated_at) VALUES ('demo_usr_agent_oth1', '+8801311000004', 'জহিরুল হক (Independent Agent 1)', 'agent', 'approved', 'bn', 1791025866701, 1791025866701);
INSERT OR IGNORE INTO agent_profiles (id, user_id, company_id, company_name, agent_license, experience_years, created_at, updated_at) VALUES ('demo_prof_demo_usr_agent_oth1', 'demo_usr_agent_oth1', 'comp_other', 'Independent / Private Brokerage', 'AGT-IND-01', 4, 1791025866701, 1791025866701);
INSERT OR IGNORE INTO users (id, mobile, name, role, account_status, language, created_at, updated_at) VALUES ('demo_usr_agent_oth2', '+8801311000005', 'ফারজানা ববি (Independent Agent 2)', 'agent', 'approved', 'bn', 1791025866701, 1791025866701);
INSERT OR IGNORE INTO agent_profiles (id, user_id, company_id, company_name, agent_license, experience_years, created_at, updated_at) VALUES ('demo_prof_demo_usr_agent_oth2', 'demo_usr_agent_oth2', 'comp_other', 'Independent / Private Brokerage', 'AGT-IND-02', 7, 1791025866701, 1791025866701);
INSERT OR IGNORE INTO users (id, mobile, name, role, account_status, language, created_at, updated_at) VALUES ('demo_usr_owner_1', '+8801312000001', 'মোঃ রফিকুল ইসলাম (Owner 1)', 'seller', 'approved', 'bn', 1791457866701, 1791457866701);
INSERT OR IGNORE INTO users (id, mobile, name, role, account_status, language, created_at, updated_at) VALUES ('demo_usr_owner_2', '+8801312000002', 'মোসাম্মৎ সুলতানা রাজিয়া (Owner 2)', 'seller', 'approved', 'bn', 1791457866701, 1791457866701);
INSERT OR IGNORE INTO users (id, mobile, name, role, account_status, language, created_at, updated_at) VALUES ('demo_usr_owner_3', '+8801312000003', 'প্রকৌশলী একেএম শামসুল আলম (Owner 3)', 'seller', 'approved', 'bn', 1791457866701, 1791457866701);
INSERT OR IGNORE INTO users (id, mobile, name, role, account_status, language, created_at, updated_at) VALUES ('demo_usr_owner_4', '+8801312000004', 'আলহাজ্ব বোরহান উদ্দিন (Owner 4)', 'seller', 'approved', 'bn', 1791457866701, 1791457866701);
INSERT OR IGNORE INTO users (id, mobile, name, role, account_status, language, created_at, updated_at) VALUES ('demo_usr_owner_5', '+8801312000005', 'ডাঃ শিরীন আক্তার (Owner 5)', 'seller', 'approved', 'bn', 1791457866701, 1791457866701);
INSERT OR IGNORE INTO users (id, mobile, name, role, account_status, language, created_at, updated_at) VALUES ('demo_usr_owner_6', '+8801312000006', 'ব্যবসায়ী মোস্তফা কামাল (Owner 6)', 'seller', 'approved', 'bn', 1791457866701, 1791457866701);
INSERT OR IGNORE INTO users (id, mobile, name, role, account_status, language, created_at, updated_at) VALUES ('demo_usr_owner_7', '+8801312000007', 'এডভোকেট মোজাম্মেল হক (Owner 7)', 'seller', 'approved', 'bn', 1791457866701, 1791457866701);
INSERT OR IGNORE INTO users (id, mobile, name, role, account_status, language, created_at, updated_at) VALUES ('demo_usr_owner_8', '+8801312000008', 'সৈয়দ নুরুল হুদা (Owner 8)', 'seller', 'approved', 'bn', 1791457866701, 1791457866701);
INSERT OR IGNORE INTO users (id, mobile, name, role, account_status, language, created_at, updated_at) VALUES ('demo_usr_buyer_1', '+8801313000001', 'তানজিম আহমেদ (Buyer 1)', 'buyer', 'approved', 'bn', 1791889866701, 1791889866701);
INSERT OR IGNORE INTO users (id, mobile, name, role, account_status, language, created_at, updated_at) VALUES ('demo_usr_buyer_2', '+8801313000002', 'নাসরীন জাহান (Buyer 2)', 'buyer', 'approved', 'bn', 1791889866701, 1791889866701);
INSERT OR IGNORE INTO users (id, mobile, name, role, account_status, language, created_at, updated_at) VALUES ('demo_usr_buyer_3', '+8801313000003', 'ব্যারিস্টার তারেক চৌধুরী (Buyer 3)', 'buyer', 'approved', 'bn', 1791889866701, 1791889866701);
INSERT OR IGNORE INTO users (id, mobile, name, role, account_status, language, created_at, updated_at) VALUES ('demo_usr_buyer_4', '+8801313000004', 'ড. শফিকুর রহমান (Buyer 4)', 'buyer', 'approved', 'bn', 1791889866701, 1791889866701);
INSERT OR IGNORE INTO users (id, mobile, name, role, account_status, language, created_at, updated_at) VALUES ('demo_usr_buyer_5', '+8801313000005', 'সাকিব আল মাহমুদ (Buyer 5)', 'buyer', 'approved', 'bn', 1791889866701, 1791889866701);
INSERT OR IGNORE INTO users (id, mobile, name, role, account_status, language, created_at, updated_at) VALUES ('demo_usr_dev_1', '+8801314000001', 'বেঙ্গল বে হোল্ডিংস (Developer 1)', 'developer', 'approved', 'bn', 1791889866701, 1791889866701);
INSERT OR IGNORE INTO developer_profiles (id, user_id, company_name, contact_person, office_address, experience, description, created_at, updated_at) VALUES ('demo_prof_demo_usr_dev_1', 'demo_usr_dev_1', 'Bengal Bay Holdings Ltd.', 'ইঞ্জিনিয়ার নাজমুল হাসান', 'Agrabad C/A, Chattogram', '15 Years', 'শীর্ষস্থানীয় রিয়েল এস্টেট ও জয়েন্ট ভেঞ্চার ডেভেলপার', 1791889866701, 1791889866701);
INSERT OR IGNORE INTO users (id, mobile, name, role, account_status, language, created_at, updated_at) VALUES ('demo_usr_dev_2', '+8801314000002', 'চিটাগং সিটি হোমস (Developer 2)', 'developer', 'approved', 'bn', 1791889866701, 1791889866701);
INSERT OR IGNORE INTO developer_profiles (id, user_id, company_name, contact_person, office_address, experience, description, created_at, updated_at) VALUES ('demo_prof_demo_usr_dev_2', 'demo_usr_dev_2', 'Chattogram City Homes Ltd.', 'মেহেদী জামান', 'Agrabad C/A, Chattogram', '15 Years', 'শীর্ষস্থানীয় রিয়েল এস্টেট ও জয়েন্ট ভেঞ্চার ডেভেলপার', 1791889866701, 1791889866701);

-- ============================================================================
-- 2. PROPERTIES (24 LISTINGS: 10 FLATS, 6 LANDS, 4 BUILDINGS, 4 DEVELOPMENTS)
-- Mix: 16 active, 4 pending_review, 2 sold, 2 soft-deleted
-- Every listing contains strict DEMO-PRIVATE-<n> markers across private columns
-- ============================================================================
INSERT OR IGNORE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, listing_agent_id, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'demo_prop_2001', 'PROP-2001', 'demo_usr_owner_1', 'demo_usr_agent_epic', 'apartment', 'apartment', 'sale',
  'DEMO-PRIVATE-TITLE-1', 'ফ্ল্যাট / অ্যাপার্টমেন্ট, 1450 বর্গফুট, নাসিরাবাদ হাউজিং সোসাইটি', 'Chattogram', 'Chattogram', 'Panchlaish', 'নাসিরাবাদ হাউজিং সোসাইটি', 'nasirabad',
  'DEMO-PRIVATE-BLOCK-1', 'DEMO-PRIVATE-ROAD-1', 'DEMO-PRIVATE-SECTOR-1', 'DEMO-PRIVATE-ADDRESS-1, রোড DEMO-PRIVATE-ROAD-1, নাসিরাবাদ হাউজিং সোসাইটি',
  1450, 'sqft', 1450, 12500000, 'total', 1, 7777777,
  'নাসিরাবাদ হাউজিং সোসাইটিতে ৩ বেডরুম ও ৩ বাথরুমের দক্ষিণমুখী খোলামেলা ব্র্যান্ড নিউ ফ্ল্যাট। আধুনিক ফিটিংস, জেনারেটর ব্যাকআপ, সার্বক্ষণিক নিরাপত্তা ও প্রশস্ত লিফট সুবিধা সংবলিত।', 30, 'দক্ষিণমুখী', 1, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'demo_usr_agent_epic', 'DEMO-PRIVATE-NOTE-1', 'DEMO-PRIVATE-NOTES-1', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', 1791544266701, 1791544266701, NULL
);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2001_owner', 'demo_prop_2001', 'owner_name', 'DEMO-PRIVATE-OWNER-1', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2001_notes', 'demo_prop_2001', 'internal_notes', 'DEMO-PRIVATE-NOTES-1', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, listing_agent_id, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'demo_prop_2002', 'PROP-2002', 'demo_usr_owner_2', 'demo_usr_agent_bti', 'apartment', 'apartment', 'sale',
  'DEMO-PRIVATE-TITLE-2', 'ফ্ল্যাট / অ্যাপার্টমেন্ট, 2100 বর্গফুট, নাসিরাবাদ হাউজিং সোসাইটি', 'Chattogram', 'Chattogram', 'Panchlaish', 'নাসিরাবাদ হাউজিং সোসাইটি', 'nasirabad',
  'DEMO-PRIVATE-BLOCK-2', 'DEMO-PRIVATE-ROAD-2', 'DEMO-PRIVATE-SECTOR-2', 'DEMO-PRIVATE-ADDRESS-2, রোড DEMO-PRIVATE-ROAD-2, নাসিরাবাদ হাউজিং সোসাইটি',
  2100, 'sqft', 2100, 21000000, 'total', 1, 7777777,
  'নাসিরাবাদে আধুনিক আর্কিটেকচারে নির্মিত ৪ বেডরুমের লাক্সারি অ্যাপার্টমেন্ট। প্রতিটি রুমে পর্যাপ্ত আলো-বাতাস, ৩টি মাস্টার বেডরুম, ডাবল ব্যালকনি এবং ২টি ডেডিকেটেড কার পার্কিং সুবিধা।', 40, 'পূর্বমুখী', 0, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'demo_usr_agent_bti', 'DEMO-PRIVATE-NOTE-2', 'DEMO-PRIVATE-NOTES-2', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', 1791630666701, 1791630666701, NULL
);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2002_owner', 'demo_prop_2002', 'owner_name', 'DEMO-PRIVATE-OWNER-2', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2002_notes', 'demo_prop_2002', 'internal_notes', 'DEMO-PRIVATE-NOTES-2', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, listing_agent_id, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'demo_prop_2003', 'PROP-2003', 'demo_usr_owner_3', 'demo_usr_agent_cpdl', 'apartment', 'apartment', 'sale',
  'DEMO-PRIVATE-TITLE-3', 'ফ্ল্যাট / অ্যাপার্টমেন্ট, 1450 বর্গফুট, পাঁচলাইশ আ/এ', 'Chattogram', 'Chattogram', 'Panchlaish', 'পাঁচলাইশ আ/এ', 'panchlaish',
  'DEMO-PRIVATE-BLOCK-3', 'DEMO-PRIVATE-ROAD-3', 'DEMO-PRIVATE-SECTOR-3', 'DEMO-PRIVATE-ADDRESS-3, রোড DEMO-PRIVATE-ROAD-3, পাঁচলাইশ আ/এ',
  1450, 'sqft', 1450, 13500000, 'total', 1, 7777777,
  'পাঁচলাইশ আবাসিক এলাকায় মনোরম ও শান্ত পরিবেশে ৩ বেডরুমের অভিজাত ফ্ল্যাট। আধুনিক কমিউনিটি হল, বাচ্চাদের খেলার জায়গা ও উন্নত অগ্নিনির্বাপণ ব্যবস্থা সম্পন্ন কনডোমিয়াম প্রকল্প।', 35, 'দক্ষিণমুখী', 1, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'demo_usr_agent_cpdl', 'DEMO-PRIVATE-NOTE-3', 'DEMO-PRIVATE-NOTES-3', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', 1791717066701, 1791717066701, NULL
);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2003_owner', 'demo_prop_2003', 'owner_name', 'DEMO-PRIVATE-OWNER-3', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2003_notes', 'demo_prop_2003', 'internal_notes', 'DEMO-PRIVATE-NOTES-3', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, listing_agent_id, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'demo_prop_2004', 'PROP-2004', 'demo_usr_owner_4', 'demo_usr_agent_oth1', 'apartment', 'apartment', 'sale',
  'DEMO-PRIVATE-TITLE-4', 'ফ্ল্যাট / অ্যাপার্টমেন্ট, 980 বর্গফুট, পাঁচলাইশ আ/এ', 'Chattogram', 'Chattogram', 'Panchlaish', 'পাঁচলাইশ আ/এ', 'panchlaish',
  'DEMO-PRIVATE-BLOCK-4', 'DEMO-PRIVATE-ROAD-4', 'DEMO-PRIVATE-SECTOR-4', 'DEMO-PRIVATE-ADDRESS-4, রোড DEMO-PRIVATE-ROAD-4, পাঁচলাইশ আ/এ',
  980, 'sqft', 980, 8500000, 'total', 1, 7777777,
  'পাঁচলাইশের কেন্দ্রস্থলে ছোট পরিবারের জন্য চমৎকার ২ বেডরুম ও ২ বাথরুমের রেডি ফ্ল্যাট। স্কুল ও হাসপাতালের কাছে চমৎকার যোগাযোগ ব্যবস্থা।', 25, 'উত্তরমুখী', 0, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'demo_usr_agent_oth1', 'DEMO-PRIVATE-NOTE-4', 'DEMO-PRIVATE-NOTES-4', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', 1791803466701, 1791803466701, NULL
);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2004_owner', 'demo_prop_2004', 'owner_name', 'DEMO-PRIVATE-OWNER-4', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2004_notes', 'demo_prop_2004', 'internal_notes', 'DEMO-PRIVATE-NOTES-4', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, listing_agent_id, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'demo_prop_2005', 'PROP-2005', 'demo_usr_owner_5', 'demo_usr_agent_bti', 'apartment', 'apartment', 'sale',
  'DEMO-PRIVATE-TITLE-5', 'ফ্ল্যাট / অ্যাপার্টমেন্ট, 2100 বর্গফুট, খুলশী', 'Chattogram', 'Chattogram', 'Khulshi', 'খুলশী', 'khulshi',
  'DEMO-PRIVATE-BLOCK-5', 'DEMO-PRIVATE-ROAD-5', 'DEMO-PRIVATE-SECTOR-5', 'DEMO-PRIVATE-ADDRESS-5, রোড DEMO-PRIVATE-ROAD-5, খুলশী',
  2100, 'sqft', 2100, 28000000, 'total', 1, 7777777,
  'অভিজাত খুলশী আবাসিক এলাকায় প্রিমিয়াম ক্যাটাগরির ৪ বেডরুমের সুপার লাক্সারি অ্যাপার্টমেন্ট। রুফটপ সুইমিং পুল, জিমনেসিয়াম, সম্পূর্ণ ইম্পোর্টেড ফিটিংস এবং উচ্চমানের সিকিউরিটি।', 40, 'দক্ষিণ-পূর্বমুখী', 1, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'demo_usr_agent_bti', 'DEMO-PRIVATE-NOTE-5', 'DEMO-PRIVATE-NOTES-5', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', 1791889866701, 1791889866701, NULL
);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2005_owner', 'demo_prop_2005', 'owner_name', 'DEMO-PRIVATE-OWNER-5', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2005_notes', 'demo_prop_2005', 'internal_notes', 'DEMO-PRIVATE-NOTES-5', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, listing_agent_id, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'demo_prop_2006', 'PROP-2006', 'demo_usr_owner_6', 'demo_usr_agent_epic', 'apartment', 'apartment', 'sale',
  'DEMO-PRIVATE-TITLE-6', 'ফ্ল্যাট / অ্যাপার্টমেন্ট, 1450 বর্গফুট, খুলশী', 'Chattogram', 'Chattogram', 'Khulshi', 'খুলশী', 'khulshi',
  'DEMO-PRIVATE-BLOCK-6', 'DEMO-PRIVATE-ROAD-6', 'DEMO-PRIVATE-SECTOR-6', 'DEMO-PRIVATE-ADDRESS-6, রোড DEMO-PRIVATE-ROAD-6, খুলশী',
  1450, 'sqft', 1450, 19500000, 'total', 1, 7777777,
  'খুলশীতে সবুজ ও ছায়াঘেরা পরিবেশে আধুনিক ৩ বেডরুমের ফ্ল্যাট। প্রশস্ত কিচেন, সার্ভেন্ট রুম ও বাথরুম সহ সুপরিকল্পিত লেআউট।', 30, 'দক্ষিণমুখী', 0, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'demo_usr_agent_epic', 'DEMO-PRIVATE-NOTE-6', 'DEMO-PRIVATE-NOTES-6', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', 1791976266701, 1791976266701, NULL
);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2006_owner', 'demo_prop_2006', 'owner_name', 'DEMO-PRIVATE-OWNER-6', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2006_notes', 'demo_prop_2006', 'internal_notes', 'DEMO-PRIVATE-NOTES-6', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, listing_agent_id, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'demo_prop_2007', 'PROP-2007', 'demo_usr_owner_7', 'demo_usr_agent_oth2', 'apartment', 'apartment', 'sale',
  'DEMO-PRIVATE-TITLE-7', 'ফ্ল্যাট / অ্যাপার্টমেন্ট, 1450 বর্গফুট, আগ্রাবাদ সি/এ', 'Chattogram', 'Chattogram', 'Double Mooring', 'আগ্রাবাদ সি/এ', 'agrabad',
  'DEMO-PRIVATE-BLOCK-7', 'DEMO-PRIVATE-ROAD-7', 'DEMO-PRIVATE-SECTOR-7', 'DEMO-PRIVATE-ADDRESS-7, রোড DEMO-PRIVATE-ROAD-7, আগ্রাবাদ সি/এ',
  1450, 'sqft', 1450, 11000000, 'total', 1, 7777777,
  'আগ্রাবাদ সি/এ বাণিজ্যিক এলাকার নিকটবর্তী আবাসিক জোনে সুবিধাজনক ৩ বেডরুমের ফ্ল্যাট। ব্যাংক ও করপোরেট পেশাজীবীদের জন্য আদর্শ আবাসন।', 30, 'পশ্চিমমুখী', 0, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'demo_usr_agent_oth2', 'DEMO-PRIVATE-NOTE-7', 'DEMO-PRIVATE-NOTES-7', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', 1792062666701, 1792062666701, NULL
);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2007_owner', 'demo_prop_2007', 'owner_name', 'DEMO-PRIVATE-OWNER-7', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2007_notes', 'demo_prop_2007', 'internal_notes', 'DEMO-PRIVATE-NOTES-7', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, listing_agent_id, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'demo_prop_2008', 'PROP-2008', 'demo_usr_owner_8', 'demo_usr_agent_cpdl', 'apartment', 'apartment', 'sale',
  'DEMO-PRIVATE-TITLE-8', 'ফ্ল্যাট / অ্যাপার্টমেন্ট, 980 বর্গফুট, আগ্রাবাদ সি/এ', 'Chattogram', 'Chattogram', 'Double Mooring', 'আগ্রাবাদ সি/এ', 'agrabad',
  'DEMO-PRIVATE-BLOCK-8', 'DEMO-PRIVATE-ROAD-8', 'DEMO-PRIVATE-SECTOR-8', 'DEMO-PRIVATE-ADDRESS-8, রোড DEMO-PRIVATE-ROAD-8, আগ্রাবাদ সি/এ',
  980, 'sqft', 980, 7500000, 'total', 1, 7777777,
  'আগ্রাবাদে সাশ্রয়ী মূল্যে ২ বেডরুমের কম্প্যাক্ট অ্যাপার্টমেন্ট। নবনির্মিত ভবন, বিদ্যুৎ ও পানির নিরবচ্ছিন্ন সংযোগ বিদ্যমান।', 20, 'পূর্বমুখী', 0, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'demo_usr_agent_cpdl', 'DEMO-PRIVATE-NOTE-8', 'DEMO-PRIVATE-NOTES-8', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'pending_review', 1792149066701, 1792149066701, NULL
);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2008_owner', 'demo_prop_2008', 'owner_name', 'DEMO-PRIVATE-OWNER-8', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2008_notes', 'demo_prop_2008', 'internal_notes', 'DEMO-PRIVATE-NOTES-8', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, listing_agent_id, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'demo_prop_2009', 'PROP-2009', 'demo_usr_owner_1', 'demo_usr_agent_oth1', 'apartment', 'apartment', 'sale',
  'DEMO-PRIVATE-TITLE-9', 'ফ্ল্যাট / অ্যাপার্টমেন্ট, 1450 বর্গফুট, হালিশহর এইচ/ই', 'Chattogram', 'Chattogram', 'Halishahar', 'হালিশহর এইচ/ই', 'halishahar',
  'DEMO-PRIVATE-BLOCK-9', 'DEMO-PRIVATE-ROAD-9', 'DEMO-PRIVATE-SECTOR-9', 'DEMO-PRIVATE-ADDRESS-9, রোড DEMO-PRIVATE-ROAD-9, হালিশহর এইচ/ই',
  1450, 'sqft', 1450, 9500000, 'total', 1, 7777777,
  'হালিশহর এইচ/ই এলাকায় মনোরম পরিবেশে ৩ বেডরুমের খোলামেলা ফ্ল্যাট। প্রশস্ত রাস্তা ও নিকটবর্তী পার্ক সুবিধা সংবলিত সুন্দর আবাসন।', 30, 'দক্ষিণমুখী', 1, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'demo_usr_agent_oth1', 'DEMO-PRIVATE-NOTE-9', 'DEMO-PRIVATE-NOTES-9', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', 1792235466701, 1792235466701, NULL
);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2009_owner', 'demo_prop_2009', 'owner_name', 'DEMO-PRIVATE-OWNER-9', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2009_notes', 'demo_prop_2009', 'internal_notes', 'DEMO-PRIVATE-NOTES-9', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, listing_agent_id, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'demo_prop_2010', 'PROP-2010', 'demo_usr_owner_2', 'demo_usr_agent_epic', 'apartment', 'apartment', 'sale',
  'DEMO-PRIVATE-TITLE-10', 'ফ্ল্যাট / অ্যাপার্টমেন্ট, 2100 বর্গফুট, চান্দগাঁও আ/এ', 'Chattogram', 'Chattogram', 'Chandgaon', 'চান্দগাঁও আ/এ', 'chandgaon',
  'DEMO-PRIVATE-BLOCK-10', 'DEMO-PRIVATE-ROAD-10', 'DEMO-PRIVATE-SECTOR-10', 'DEMO-PRIVATE-ADDRESS-10, রোড DEMO-PRIVATE-ROAD-10, চান্দগাঁও আ/এ',
  2100, 'sqft', 2100, 14500000, 'total', 1, 7777777,
  'চান্দগাঁও আবাসিক এলাকায় ৪ বেডরুমের সুবিশাল ফ্ল্যাট। (প্রপার্টিটি সফলভাবে বিক্রয় সম্পন্ন হয়েছে)।', 30, 'দক্ষিণমুখী', 0, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'demo_usr_agent_epic', 'DEMO-PRIVATE-NOTE-10', 'DEMO-PRIVATE-NOTES-10', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'sold', 1792321866701, 1792321866701, NULL
);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2010_owner', 'demo_prop_2010', 'owner_name', 'DEMO-PRIVATE-OWNER-10', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2010_notes', 'demo_prop_2010', 'internal_notes', 'DEMO-PRIVATE-NOTES-10', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, listing_agent_id, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'demo_prop_2011', 'PROP-2011', 'demo_usr_owner_3', 'demo_usr_agent_bti', 'residential-plot', 'residential-plot', 'sale',
  'DEMO-PRIVATE-TITLE-11', 'আবাসিক প্লট, 5 কাঠা, নাসিরাবাদ হাউজিং সোসাইটি', 'Chattogram', 'Chattogram', 'Panchlaish', 'নাসিরাবাদ হাউজিং সোসাইটি', 'nasirabad',
  'DEMO-PRIVATE-BLOCK-11', 'DEMO-PRIVATE-ROAD-11', 'DEMO-PRIVATE-SECTOR-11', 'DEMO-PRIVATE-ADDRESS-11, রোড DEMO-PRIVATE-ROAD-11, নাসিরাবাদ হাউজিং সোসাইটি',
  5, 'katha', 3600, 32500000, 'total', 1, 7777777,
  'নাসিরাবাদ হাউজিং সোসাইটিতে ৫ কাঠার নিষ্কন্টক আবাসিক প্লট। ৪০ ফুট প্রশস্ত পিচঢালা সড়ক, সম্পূর্ণ প্রস্তুত বাউন্ডারি ও রাজউক/সিডিএ অনুমোদিত। প্রতি কাঠা ৬৫ লাখ টাকা।', 40, 'দক্ষিণমুখী', 1, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'demo_usr_agent_bti', 'DEMO-PRIVATE-NOTE-11', 'DEMO-PRIVATE-NOTES-11', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', 1792408266701, 1792408266701, NULL
);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2011_owner', 'demo_prop_2011', 'owner_name', 'DEMO-PRIVATE-OWNER-11', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2011_notes', 'demo_prop_2011', 'internal_notes', 'DEMO-PRIVATE-NOTES-11', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, listing_agent_id, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'demo_prop_2012', 'PROP-2012', 'demo_usr_owner_4', 'demo_usr_agent_cpdl', 'commercial-plot', 'commercial-plot', 'sale',
  'DEMO-PRIVATE-TITLE-12', 'বাণিজ্যিক প্লট, 8 কাঠা, নাসিরাবাদ হাউজিং সোসাইটি', 'Chattogram', 'Chattogram', 'Panchlaish', 'নাসিরাবাদ হাউজিং সোসাইটি', 'nasirabad',
  'DEMO-PRIVATE-BLOCK-12', 'DEMO-PRIVATE-ROAD-12', 'DEMO-PRIVATE-SECTOR-12', 'DEMO-PRIVATE-ADDRESS-12, রোড DEMO-PRIVATE-ROAD-12, নাসিরাবাদ হাউজিং সোসাইটি',
  8, 'katha', 5760, 120000000, 'total', 1, 7777777,
  'নাসিরাবাদের প্রধান সংযোগ সড়কের পাশে ৮ কাঠার অত্যন্ত আকর্ষণীয় বাণিজ্যিক প্লট। করপোরেট হেডকোয়ার্টার বা বাণিজ্যিক ভবনের জন্য আদর্শ। প্রতি কাঠা ১.৫ কোটি টাকা।', 60, 'পূর্বমুখী', 1, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'demo_usr_agent_cpdl', 'DEMO-PRIVATE-NOTE-12', 'DEMO-PRIVATE-NOTES-12', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', 1792494666701, 1792494666701, NULL
);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2012_owner', 'demo_prop_2012', 'owner_name', 'DEMO-PRIVATE-OWNER-12', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2012_notes', 'demo_prop_2012', 'internal_notes', 'DEMO-PRIVATE-NOTES-12', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, listing_agent_id, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'demo_prop_2013', 'PROP-2013', 'demo_usr_owner_5', 'demo_usr_agent_epic', 'residential-plot', 'residential-plot', 'sale',
  'DEMO-PRIVATE-TITLE-13', 'আবাসিক প্লট, 4 কাঠা, পাঁচলাইশ আ/এ', 'Chattogram', 'Chattogram', 'Panchlaish', 'পাঁচলাইশ আ/এ', 'panchlaish',
  'DEMO-PRIVATE-BLOCK-13', 'DEMO-PRIVATE-ROAD-13', 'DEMO-PRIVATE-SECTOR-13', 'DEMO-PRIVATE-ADDRESS-13, রোড DEMO-PRIVATE-ROAD-13, পাঁচলাইশ আ/এ',
  4, 'katha', 2880, 30000000, 'total', 1, 7777777,
  'পাঁচলাইশ আবাসিক এলাকায় ৪ কাঠার সুন্দর স্কয়ার সাইজের আবাসিক প্লট। একক মালিকানা, নিষ্কন্টক কাগজ ও নামজারি সম্পন্ন। প্রতি কাঠা ৭৫ লাখ টাকা।', 30, 'দক্ষিণমুখী', 0, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'demo_usr_agent_epic', 'DEMO-PRIVATE-NOTE-13', 'DEMO-PRIVATE-NOTES-13', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', 1792581066701, 1792581066701, NULL
);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2013_owner', 'demo_prop_2013', 'owner_name', 'DEMO-PRIVATE-OWNER-13', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2013_notes', 'demo_prop_2013', 'internal_notes', 'DEMO-PRIVATE-NOTES-13', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, listing_agent_id, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'demo_prop_2014', 'PROP-2014', 'demo_usr_owner_6', 'demo_usr_agent_oth1', 'residential-plot', 'residential-plot', 'sale',
  'DEMO-PRIVATE-TITLE-14', 'আবাসিক প্লট, 6 কাঠা, পাঁচলাইশ আ/এ', 'Chattogram', 'Chattogram', 'Panchlaish', 'পাঁচলাইশ আ/এ', 'panchlaish',
  'DEMO-PRIVATE-BLOCK-14', 'DEMO-PRIVATE-ROAD-14', 'DEMO-PRIVATE-SECTOR-14', 'DEMO-PRIVATE-ADDRESS-14, রোড DEMO-PRIVATE-ROAD-14, পাঁচলাইশ আ/এ',
  6, 'katha', 4320, 48000000, 'total', 1, 7777777,
  'পাঁচলাইশে ৬ কাঠার আকর্ষণীয় আবাসিক প্লট। নিরিবিলি পরিবেশ ও সকল নাগরিক সুবিধা সংবলিত। প্রতি কাঠা ৮০ লাখ টাকা।', 30, 'উত্তরমুখী', 1, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'demo_usr_agent_oth1', 'DEMO-PRIVATE-NOTE-14', 'DEMO-PRIVATE-NOTES-14', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'pending_review', 1792667466701, 1792667466701, NULL
);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2014_owner', 'demo_prop_2014', 'owner_name', 'DEMO-PRIVATE-OWNER-14', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2014_notes', 'demo_prop_2014', 'internal_notes', 'DEMO-PRIVATE-NOTES-14', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, listing_agent_id, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'demo_prop_2015', 'PROP-2015', 'demo_usr_owner_7', 'demo_usr_agent_bti', 'residential-plot', 'residential-plot', 'sale',
  'DEMO-PRIVATE-TITLE-15', 'আবাসিক প্লট, 10 কাঠা, খুলশী', 'Chattogram', 'Chattogram', 'Khulshi', 'খুলশী', 'khulshi',
  'DEMO-PRIVATE-BLOCK-15', 'DEMO-PRIVATE-ROAD-15', 'DEMO-PRIVATE-SECTOR-15', 'DEMO-PRIVATE-ADDRESS-15, রোড DEMO-PRIVATE-ROAD-15, খুলশী',
  10, 'katha', 7200, 180000000, 'total', 1, 7777777,
  'ভিআইপি খুলশী হিলভিউ এলাকায় ১০ কাঠার প্রিমিয়াম আবাসিক প্লট। ভিআইপি রেসিডেন্স বা বাংলো নির্মাণের জন্য উপযুক্ত। প্রতি কাঠা ১.৮ কোটি টাকা।', 50, 'দক্ষিণমুখী', 1, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'demo_usr_agent_bti', 'DEMO-PRIVATE-NOTE-15', 'DEMO-PRIVATE-NOTES-15', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', 1792753866701, 1792753866701, NULL
);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2015_owner', 'demo_prop_2015', 'owner_name', 'DEMO-PRIVATE-OWNER-15', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2015_notes', 'demo_prop_2015', 'internal_notes', 'DEMO-PRIVATE-NOTES-15', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, listing_agent_id, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'demo_prop_2016', 'PROP-2016', 'demo_usr_owner_8', 'demo_usr_agent_oth2', 'residential-plot', 'residential-plot', 'sale',
  'DEMO-PRIVATE-TITLE-16', 'আবাসিক প্লট, 3 কাঠা, হালিশহর এইচ/ই', 'Chattogram', 'Chattogram', 'Halishahar', 'হালিশহর এইচ/ই', 'halishahar',
  'DEMO-PRIVATE-BLOCK-16', 'DEMO-PRIVATE-ROAD-16', 'DEMO-PRIVATE-SECTOR-16', 'DEMO-PRIVATE-ADDRESS-16, রোড DEMO-PRIVATE-ROAD-16, হালিশহর এইচ/ই',
  3, 'katha', 2160, 13500000, 'total', 1, 7777777,
  'হালিশহর হাউজিং এস্টেটে ৩ কাঠার রেডি আবাসিক প্লট। গ্যাস, বিদ্যুৎ ও ওয়াসা সংযোগ সংলগ্ন। প্রতি কাঠা ৪৫ লাখ টাকা।', 25, 'পূর্বমুখী', 0, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'demo_usr_agent_oth2', 'DEMO-PRIVATE-NOTE-16', 'DEMO-PRIVATE-NOTES-16', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', 1792840266701, 1792840266701, NULL
);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2016_owner', 'demo_prop_2016', 'owner_name', 'DEMO-PRIVATE-OWNER-16', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2016_notes', 'demo_prop_2016', 'internal_notes', 'DEMO-PRIVATE-NOTES-16', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, listing_agent_id, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'demo_prop_2017', 'PROP-2017', 'demo_usr_owner_1', 'demo_usr_agent_epic', 'residential-building', 'residential-building', 'sale',
  'DEMO-PRIVATE-TITLE-17', 'আবাসিক ভবন, 12500 বর্গফুট, নাসিরাবাদ হাউজিং সোসাইটি', 'Chattogram', 'Chattogram', 'Panchlaish', 'নাসিরাবাদ হাউজিং সোসাইটি', 'nasirabad',
  'DEMO-PRIVATE-BLOCK-17', 'DEMO-PRIVATE-ROAD-17', 'DEMO-PRIVATE-SECTOR-17', 'DEMO-PRIVATE-ADDRESS-17, রোড DEMO-PRIVATE-ROAD-17, নাসিরাবাদ হাউজিং সোসাইটি',
  12500, 'sqft', 12500, 120000000, 'total', 1, 7777777,
  'নাসিরাবাদে জি+৬ তলা বিশিষ্ট সম্পূর্ণ নতুন আবাসিক ভবন। মোট ১২টি ইউনিট (প্রতি ফ্লোরে ২টি করে ফ্ল্যাট), লিফট, সাব-স্টেশন ও সিসিটিভি ক্যামেরা সংবলিত। মূল্য ১২ কোটি টাকা।', 35, 'দক্ষিণমুখী', 1, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'demo_usr_agent_epic', 'DEMO-PRIVATE-NOTE-17', 'DEMO-PRIVATE-NOTES-17', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', 1792926666701, 1792926666701, NULL
);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2017_owner', 'demo_prop_2017', 'owner_name', 'DEMO-PRIVATE-OWNER-17', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2017_notes', 'demo_prop_2017', 'internal_notes', 'DEMO-PRIVATE-NOTES-17', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, listing_agent_id, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'demo_prop_2018', 'PROP-2018', 'demo_usr_owner_2', 'demo_usr_agent_bti', 'commercial-building', 'commercial-building', 'sale',
  'DEMO-PRIVATE-TITLE-18', 'বাণিজ্যিক ভবন, 22000 বর্গফুট, আগ্রাবাদ সি/এ', 'Chattogram', 'Chattogram', 'Double Mooring', 'আগ্রাবাদ সি/এ', 'agrabad',
  'DEMO-PRIVATE-BLOCK-18', 'DEMO-PRIVATE-ROAD-18', 'DEMO-PRIVATE-SECTOR-18', 'DEMO-PRIVATE-ADDRESS-18, রোড DEMO-PRIVATE-ROAD-18, আগ্রাবাদ সি/এ',
  22000, 'sqft', 22000, 220000000, 'total', 1, 7777777,
  'আগ্রাবাদ সি/এ বাণিজ্যিক এলাকার প্রাণকেন্দ্রে জি+৮ তলা আধুনিক বাণিজ্যিক ভবন। মাল্টি-লেভেল কার পার্কিং, কেন্দ্রীয় শীতাতপ নিয়ন্ত্রণ ব্যবস্থা ও লিফট সুবিধা। মূল্য ২২ কোটি টাকা।', 60, 'দক্ষিণ-পূর্বমুখী', 1, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'demo_usr_agent_bti', 'DEMO-PRIVATE-NOTE-18', 'DEMO-PRIVATE-NOTES-18', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', 1793013066701, 1793013066701, NULL
);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2018_owner', 'demo_prop_2018', 'owner_name', 'DEMO-PRIVATE-OWNER-18', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2018_notes', 'demo_prop_2018', 'internal_notes', 'DEMO-PRIVATE-NOTES-18', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, listing_agent_id, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'demo_prop_2019', 'PROP-2019', 'demo_usr_owner_3', 'demo_usr_agent_oth1', 'residential-building', 'residential-building', 'sale',
  'DEMO-PRIVATE-TITLE-19', 'আবাসিক ভবন, 11000 বর্গফুট, আগ্রাবাদ সি/এ', 'Chattogram', 'Chattogram', 'Double Mooring', 'আগ্রাবাদ সি/এ', 'agrabad',
  'DEMO-PRIVATE-BLOCK-19', 'DEMO-PRIVATE-ROAD-19', 'DEMO-PRIVATE-SECTOR-19', 'DEMO-PRIVATE-ADDRESS-19, রোড DEMO-PRIVATE-ROAD-19, আগ্রাবাদ সি/এ',
  11000, 'sqft', 11000, 95000000, 'total', 1, 7777777,
  'আগ্রাবাদ আবাসিক জোনে জি+৬ তলা আবাসিক ভবন। নিয়মিত ভাড়াটিয়া সংবলিত চলমান ক্যাশফ্লো জেনারেটিং প্রপার্টি। মূল্য ৯.৫ কোটি টাকা।', 30, 'পূর্বমুখী', 0, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'demo_usr_agent_oth1', 'DEMO-PRIVATE-NOTE-19', 'DEMO-PRIVATE-NOTES-19', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'pending_review', 1793099466701, 1793099466701, NULL
);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2019_owner', 'demo_prop_2019', 'owner_name', 'DEMO-PRIVATE-OWNER-19', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2019_notes', 'demo_prop_2019', 'internal_notes', 'DEMO-PRIVATE-NOTES-19', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, listing_agent_id, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'demo_prop_2020', 'PROP-2020', 'demo_usr_owner_4', 'demo_usr_agent_cpdl', 'residential-building', 'residential-building', 'sale',
  'DEMO-PRIVATE-TITLE-20', 'আবাসিক ভবন, 10000 বর্গফুট, নাসিরাবাদ হাউজিং সোসাইটি', 'Chattogram', 'Chattogram', 'Panchlaish', 'নাসিরাবাদ হাউজিং সোসাইটি', 'nasirabad',
  'DEMO-PRIVATE-BLOCK-20', 'DEMO-PRIVATE-ROAD-20', 'DEMO-PRIVATE-SECTOR-20', 'DEMO-PRIVATE-ADDRESS-20, রোড DEMO-PRIVATE-ROAD-20, নাসিরাবাদ হাউজিং সোসাইটি',
  10000, 'sqft', 10000, 80000000, 'total', 1, 7777777,
  'নাসিরাবাদে জি+৬ তলা আবাসিক ভবন। (সফট ডিলিটেড ডেমো প্রপার্টি)।', 25, 'উত্তরমুখী', 0, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'demo_usr_agent_cpdl', 'DEMO-PRIVATE-NOTE-20', 'DEMO-PRIVATE-NOTES-20', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'inactive', 1793185866701, 1793185866701, 1793185866701
);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2020_owner', 'demo_prop_2020', 'owner_name', 'DEMO-PRIVATE-OWNER-20', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2020_notes', 'demo_prop_2020', 'internal_notes', 'DEMO-PRIVATE-NOTES-20', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, listing_agent_id, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'demo_prop_2021', 'PROP-2021', 'demo_usr_owner_5', 'demo_usr_agent_bti', 'development-land', 'development-land', 'development',
  'DEMO-PRIVATE-TITLE-21', 'উন্নয়ন উপযোগী জমি (JV), 15 কাঠা, পাঁচলাইশ আ/এ', 'Chattogram', 'Chattogram', 'Panchlaish', 'পাঁচলাইশ আ/এ', 'panchlaish',
  'DEMO-PRIVATE-BLOCK-21', 'DEMO-PRIVATE-ROAD-21', 'DEMO-PRIVATE-SECTOR-21', 'DEMO-PRIVATE-ADDRESS-21, রোড DEMO-PRIVATE-ROAD-21, পাঁচলাইশ আ/এ',
  15, 'katha', 10800, 0, 'total', 1, 7777777,
  'পাঁচলাইশ আবাসিক এলাকায় ১৫ কাঠার প্রশস্ত ফ্রন্টেজ সংবলিত প্রাইম ডেভেলপমেন্ট ল্যান্ড। স্বনামধন্য ডেভেলপারদের সাথে ৫০:৫০ অনুপাতে জয়েন্ট ভেঞ্চার চুক্তি আলোচনা সাপেক্ষ।', 40, 'দক্ষিণমুখী', 1, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'demo_usr_agent_bti', 'DEMO-PRIVATE-NOTE-21', 'DEMO-PRIVATE-NOTES-21', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', 1793272266701, 1793272266701, NULL
);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2021_owner', 'demo_prop_2021', 'owner_name', 'DEMO-PRIVATE-OWNER-21', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2021_notes', 'demo_prop_2021', 'internal_notes', 'DEMO-PRIVATE-NOTES-21', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, listing_agent_id, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'demo_prop_2022', 'PROP-2022', 'demo_usr_owner_6', 'demo_usr_agent_epic', 'development-land', 'development-land', 'development',
  'DEMO-PRIVATE-TITLE-22', 'উন্নয়ন উপযোগী জমি (JV), 20 কাঠা, পাঁচলাইশ আ/এ', 'Chattogram', 'Chattogram', 'Panchlaish', 'পাঁচলাইশ আ/এ', 'panchlaish',
  'DEMO-PRIVATE-BLOCK-22', 'DEMO-PRIVATE-ROAD-22', 'DEMO-PRIVATE-SECTOR-22', 'DEMO-PRIVATE-ADDRESS-22, রোড DEMO-PRIVATE-ROAD-22, পাঁচলাইশ আ/এ',
  20, 'katha', 14400, 0, 'total', 1, 7777777,
  'পাঁচলাইশে ২০ কাঠার জয়েন্ট ভেঞ্চার উন্নয়ন জমি। (সফট ডিলিটেড ডেমো প্রপার্টি)।', 45, 'পূর্বমুখী', 1, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'demo_usr_agent_epic', 'DEMO-PRIVATE-NOTE-22', 'DEMO-PRIVATE-NOTES-22', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'inactive', 1793358666701, 1793358666701, 1792753866701
);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2022_owner', 'demo_prop_2022', 'owner_name', 'DEMO-PRIVATE-OWNER-22', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2022_notes', 'demo_prop_2022', 'internal_notes', 'DEMO-PRIVATE-NOTES-22', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, listing_agent_id, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'demo_prop_2023', 'PROP-2023', 'demo_usr_owner_7', 'demo_usr_agent_cpdl', 'development-land', 'development-land', 'development',
  'DEMO-PRIVATE-TITLE-23', 'উন্নয়ন উপযোগী জমি (JV), 30 কাঠা, খুলশী', 'Chattogram', 'Chattogram', 'Khulshi', 'খুলশী', 'khulshi',
  'DEMO-PRIVATE-BLOCK-23', 'DEMO-PRIVATE-ROAD-23', 'DEMO-PRIVATE-SECTOR-23', 'DEMO-PRIVATE-ADDRESS-23, রোড DEMO-PRIVATE-ROAD-23, খুলশী',
  30, 'katha', 21600, 0, 'total', 1, 7777777,
  'খুলশী ভিআইপি এলাকায় ৩০ কাঠার সুবিশাল জমি কনডোমিয়াম ও লাক্সারি প্রজেক্ট ডেভেলপমেন্টের জন্য উপযুক্ত। প্রশস্ত রোড ও মনোরম পরিবেশ।', 50, 'দক্ষিণমুখী', 1, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'demo_usr_agent_cpdl', 'DEMO-PRIVATE-NOTE-23', 'DEMO-PRIVATE-NOTES-23', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'pending_review', 1793445066701, 1793445066701, NULL
);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2023_owner', 'demo_prop_2023', 'owner_name', 'DEMO-PRIVATE-OWNER-23', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2023_notes', 'demo_prop_2023', 'internal_notes', 'DEMO-PRIVATE-NOTES-23', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, listing_agent_id, percentage_note, admin_feedback, public_fields, status, created_at, updated_at, deleted_at
) VALUES (
  'demo_prop_2024', 'PROP-2024', 'demo_usr_owner_8', 'demo_usr_agent_oth2', 'development-land', 'development-land', 'development',
  'DEMO-PRIVATE-TITLE-24', 'উন্নয়ন উপযোগী জমি (JV), 12 কাঠা, খুলশী', 'Chattogram', 'Chattogram', 'Khulshi', 'খুলশী', 'khulshi',
  'DEMO-PRIVATE-BLOCK-24', 'DEMO-PRIVATE-ROAD-24', 'DEMO-PRIVATE-SECTOR-24', 'DEMO-PRIVATE-ADDRESS-24, রোড DEMO-PRIVATE-ROAD-24, খুলশী',
  12, 'katha', 8640, 0, 'total', 1, 7777777,
  'খুলশী এলাকায় ১২ কাঠার জমি জয়েন্ট ভেঞ্চারে সফলভাবে চুক্তি সম্পন্ন হয়েছে।', 35, 'দক্ষিণমুখী', 0, 'রেডি', 'বিদ্যুৎ, গ্যাস, পানি', 'নিষ্কন্টক ও নামজারি সম্পন্ন',
  'verified', 'demo_usr_agent_oth2', 'DEMO-PRIVATE-NOTE-24', 'DEMO-PRIVATE-NOTES-24', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'sold', 1793531466701, 1793531466701, NULL
);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2024_owner', 'demo_prop_2024', 'owner_name', 'DEMO-PRIVATE-OWNER-24', 'string', 1, 1793617866701, 1793617866701);
INSERT OR IGNORE INTO property_field_values (id, property_id, field_name, field_value, field_type, is_private, created_at, updated_at) VALUES ('demo_pfv_demo_prop_2024_notes', 'demo_prop_2024', 'internal_notes', 'DEMO-PRIVATE-NOTES-24', 'string', 1, 1793617866701, 1793617866701);

-- ============================================================================
-- 3. REQUIREMENTS (10 BUYER REQS: 7 ACTIVE, 2 MATCHED, 1 FULFILLED; 3 DEV REQS)
-- ============================================================================
INSERT OR IGNORE INTO buyer_requirements (id, display_id, buyer_id, category, category_id, areas, budget_mode, budget_max, size_mode, size_min, size_max, size_unit, size_min_sqft, size_max_sqft, road_width_min, comments, status, created_at, updated_at) VALUES ('demo_breq_1', 'REQ-B-101', 'demo_usr_buyer_1', 'apartment', 'apartment', '["nasirabad","panchlaish"]', 'total', 15000000, 'range', 1200, 1600, 'sqft', 1200, 1600, 20, 'DEMO-PRIVATE-REQ-NOTE-1', 'active', 1791976266701, 1791976266701);
INSERT OR IGNORE INTO buyer_requirements (id, display_id, buyer_id, category, category_id, areas, budget_mode, budget_max, size_mode, size_min, size_max, size_unit, size_min_sqft, size_max_sqft, road_width_min, comments, status, created_at, updated_at) VALUES ('demo_breq_2', 'REQ-B-102', 'demo_usr_buyer_2', 'apartment', 'apartment', '["khulshi"]', 'total', 30000000, 'range', 1800, 2400, 'sqft', 1800, 2400, 20, 'DEMO-PRIVATE-REQ-NOTE-2', 'active', 1792062666701, 1792062666701);
INSERT OR IGNORE INTO buyer_requirements (id, display_id, buyer_id, category, category_id, areas, budget_mode, budget_max, size_mode, size_min, size_max, size_unit, size_min_sqft, size_max_sqft, road_width_min, comments, status, created_at, updated_at) VALUES ('demo_breq_3', 'REQ-B-103', 'demo_usr_buyer_3', 'residential-plot', 'residential-plot', '["nasirabad"]', 'total', 40000000, 'range', 4, 7, 'katha', 2880, 5040, 20, 'DEMO-PRIVATE-REQ-NOTE-3', 'active', 1792149066701, 1792149066701);
INSERT OR IGNORE INTO buyer_requirements (id, display_id, buyer_id, category, category_id, areas, budget_mode, budget_max, size_mode, size_min, size_max, size_unit, size_min_sqft, size_max_sqft, road_width_min, comments, status, created_at, updated_at) VALUES ('demo_breq_4', 'REQ-B-104', 'demo_usr_buyer_4', 'residential-plot', 'residential-plot', '["panchlaish","khulshi"]', 'total', 200000000, 'range', 8, 12, 'katha', 5760, 8640, 20, 'DEMO-PRIVATE-REQ-NOTE-4', 'active', 1792235466701, 1792235466701);
INSERT OR IGNORE INTO buyer_requirements (id, display_id, buyer_id, category, category_id, areas, budget_mode, budget_max, size_mode, size_min, size_max, size_unit, size_min_sqft, size_max_sqft, road_width_min, comments, status, created_at, updated_at) VALUES ('demo_breq_5', 'REQ-B-105', 'demo_usr_buyer_5', 'commercial-building', 'commercial-building', '["agrabad"]', 'total', 250000000, 'range', 15000, 25000, 'sqft', 15000, 25000, 20, 'DEMO-PRIVATE-REQ-NOTE-5', 'active', 1792321866701, 1792321866701);
INSERT OR IGNORE INTO buyer_requirements (id, display_id, buyer_id, category, category_id, areas, budget_mode, budget_max, size_mode, size_min, size_max, size_unit, size_min_sqft, size_max_sqft, road_width_min, comments, status, created_at, updated_at) VALUES ('demo_breq_6', 'REQ-B-106', 'demo_usr_buyer_1', 'apartment', 'apartment', '["agrabad","halishahar"]', 'total', 12000000, 'range', 1200, 1500, 'sqft', 1200, 1500, 20, 'DEMO-PRIVATE-REQ-NOTE-6', 'active', 1792408266701, 1792408266701);
INSERT OR IGNORE INTO buyer_requirements (id, display_id, buyer_id, category, category_id, areas, budget_mode, budget_max, size_mode, size_min, size_max, size_unit, size_min_sqft, size_max_sqft, road_width_min, comments, status, created_at, updated_at) VALUES ('demo_breq_7', 'REQ-B-107', 'demo_usr_buyer_2', 'residential-plot', 'residential-plot', '["halishahar"]', 'total', 18000000, 'range', 3, 5, 'katha', 2160, 3600, 20, 'DEMO-PRIVATE-REQ-NOTE-7', 'active', 1792494666701, 1792494666701);
INSERT OR IGNORE INTO buyer_requirements (id, display_id, buyer_id, category, category_id, areas, budget_mode, budget_max, size_mode, size_min, size_max, size_unit, size_min_sqft, size_max_sqft, road_width_min, comments, status, created_at, updated_at) VALUES ('demo_breq_8', 'REQ-B-108', 'demo_usr_buyer_3', 'apartment', 'apartment', '["nasirabad"]', 'total', 14000000, 'range', 1300, 1600, 'sqft', 1300, 1600, 20, 'DEMO-PRIVATE-REQ-NOTE-8', 'active', 1792581066701, 1792581066701);
INSERT OR IGNORE INTO buyer_requirements (id, display_id, buyer_id, category, category_id, areas, budget_mode, budget_max, size_mode, size_min, size_max, size_unit, size_min_sqft, size_max_sqft, road_width_min, comments, status, created_at, updated_at) VALUES ('demo_breq_9', 'REQ-B-109', 'demo_usr_buyer_4', 'residential-building', 'residential-building', '["nasirabad"]', 'total', 150000000, 'range', 10000, 15000, 'sqft', 10000, 15000, 20, 'DEMO-PRIVATE-REQ-NOTE-9', 'active', 1792667466701, 1792667466701);
INSERT OR IGNORE INTO buyer_requirements (id, display_id, buyer_id, category, category_id, areas, budget_mode, budget_max, size_mode, size_min, size_max, size_unit, size_min_sqft, size_max_sqft, road_width_min, comments, status, created_at, updated_at) VALUES ('demo_breq_10', 'REQ-B-110', 'demo_usr_buyer_5', 'apartment', 'apartment', '["chandgaon"]', 'total', 16000000, 'range', 1800, 2200, 'sqft', 1800, 2200, 20, 'DEMO-PRIVATE-REQ-NOTE-10', 'fulfilled', 1792753866701, 1792753866701);
INSERT OR IGNORE INTO developer_requirements (id, display_id, developer_id, company_name, areas, size_min, size_max, size_unit, size_min_sqft, size_max_sqft, road_width_min, frontage_min, land_type, ratio, owner_terms, legal_needs, status, created_at, updated_at) VALUES ('demo_dreq_1', 'REQ-D-101', 'demo_usr_dev_1', 'Bengal Bay Holdings Ltd.', '["panchlaish","khulshi"]', 15, 25, 'katha', 10800, 18000, 30, 60, 'উঁচু ও নিষ্কন্টক জমি', '50:50', '৫০% সাইনিং মানি আলোচনা সাপেক্ষ', 'সিডিএ ক্লিয়ারেন্স ও নিষ্কন্টক খতিয়ান আবশ্যক', 'active', 1792321866701, 1792321866701);
INSERT OR IGNORE INTO developer_requirements (id, display_id, developer_id, company_name, areas, size_min, size_max, size_unit, size_min_sqft, size_max_sqft, road_width_min, frontage_min, land_type, ratio, owner_terms, legal_needs, status, created_at, updated_at) VALUES ('demo_dreq_2', 'REQ-D-102', 'demo_usr_dev_2', 'Chattogram City Homes Ltd.', '["khulshi"]', 20, 40, 'katha', 14400, 28800, 30, 60, 'উঁচু ও নিষ্কন্টক জমি', '52:48', '৫০% সাইনিং মানি আলোচনা সাপেক্ষ', 'সিডিএ ক্লিয়ারেন্স ও নিষ্কন্টক খতিয়ান আবশ্যক', 'active', 1792321866701, 1792321866701);
INSERT OR IGNORE INTO developer_requirements (id, display_id, developer_id, company_name, areas, size_min, size_max, size_unit, size_min_sqft, size_max_sqft, road_width_min, frontage_min, land_type, ratio, owner_terms, legal_needs, status, created_at, updated_at) VALUES ('demo_dreq_3', 'REQ-D-103', 'demo_usr_dev_1', 'Bengal Bay Holdings Ltd.', '["panchlaish"]', 15, 30, 'katha', 10800, 21600, 30, 60, 'উঁচু ও নিষ্কন্টক জমি', '50:50', '৫০% সাইনিং মানি আলোচনা সাপেক্ষ', 'সিডিএ ক্লিয়ারেন্স ও নিষ্কন্টক খতিয়ান আবশ্যক', 'active', 1792321866701, 1792321866701);

-- ============================================================================
-- 4. MATCHES (6 BUYER MATCHES: 2 APPROVED, 2 NEW, 1 REJECTED, 1 NOTIFIED; 2 DEV MATCHES)
-- ============================================================================
INSERT OR IGNORE INTO matches (id, kind, requirement_id, property_id, type, score, status, review_note, created_at, updated_at) VALUES ('demo_mat_b_1', 'buyer_property', 'demo_breq_1', 'demo_prop_2001', 'exact', 95, 'approved', 'বাজেট, এরিয়া এবং ফ্ল্যাটের মাপ ১০০% সামঞ্জস্যপূর্ণ', 1792753866701, 1792753866701);
INSERT OR IGNORE INTO matches (id, kind, requirement_id, property_id, type, score, status, review_note, created_at, updated_at) VALUES ('demo_mat_b_2', 'buyer_property', 'demo_breq_2', 'demo_prop_2005', 'exact', 92, 'approved', 'খুলশী অভিজাত জোনে ক্লায়েন্টের চাহিদামাফিক প্রিমিয়াম ফ্ল্যাট', 1792753866701, 1792753866701);
INSERT OR IGNORE INTO matches (id, kind, requirement_id, property_id, type, score, status, review_note, created_at, updated_at) VALUES ('demo_mat_b_3', 'buyer_property', 'demo_breq_3', 'demo_prop_2011', 'exact', 88, 'new', 'নাসিরাবাদে ৫ কাঠার রেডি প্লট বাজেটের মধ্যে', 1792753866701, 1792753866701);
INSERT OR IGNORE INTO matches (id, kind, requirement_id, property_id, type, score, status, review_note, created_at, updated_at) VALUES ('demo_mat_b_4', 'buyer_property', 'demo_breq_6', 'demo_prop_2007', 'partial', 78, 'new', 'আগ্রাবাদে সাইজ মিলেছে, রাস্তার প্রশস্ততা যাচাইযোগ্য', 1792753866701, 1792753866701);
INSERT OR IGNORE INTO matches (id, kind, requirement_id, property_id, type, score, status, review_note, created_at, updated_at) VALUES ('demo_mat_b_5', 'buyer_property', 'demo_breq_4', 'demo_prop_2013', 'partial', 62, 'rejected', 'বাজেটের চেয়ে বেশি এবং সাইজ সামান্য ছোট', 1792753866701, 1792753866701);
INSERT OR IGNORE INTO matches (id, kind, requirement_id, property_id, type, score, status, review_note, created_at, updated_at) VALUES ('demo_mat_b_6', 'buyer_property', 'demo_breq_8', 'demo_prop_2003', 'exact', 90, 'notified', 'ক্রেতাকে নোটিফিকেশন পাঠানো হয়েছে ও ভিজিট নির্ধারণের জন্য অপেক্ষমাণ', 1792753866701, 1792753866701);
INSERT OR IGNORE INTO matches (id, kind, requirement_id, property_id, type, score, status, review_note, created_at, updated_at) VALUES ('demo_mat_d_1', 'developer_land', 'demo_dreq_1', 'demo_prop_2021', 'exact', 96, 'approved', 'পাঁচলাইশে ১৫ কাঠার জয়েন্ট ভেঞ্চার জমি ডেভেলপারের শতভাগ পছন্দের', 1792753866701, 1792753866701);
INSERT OR IGNORE INTO matches (id, kind, requirement_id, property_id, type, score, status, review_note, created_at, updated_at) VALUES ('demo_mat_d_2', 'developer_land', 'demo_dreq_2', 'demo_prop_2023', 'exact', 85, 'new', 'খুলশীতে ৩০ কাঠার বৃহৎ প্রকল্প', 1792753866701, 1792753866701);

-- ============================================================================
-- 5. SITE VISITS & STATUS HISTORY
-- ============================================================================
INSERT OR IGNORE INTO visits (id, property_id, buyer_id, requirement_id, preferred_date, preferred_time, assigned_user_id, status, notes, created_at, updated_at) VALUES ('demo_vis_1', 'demo_prop_2001', 'demo_usr_buyer_1', 'demo_breq_1', '2026-11-08', '11:00 AM', 'demo_usr_agent_epic', 'requested', 'ক্রেতা শনিবার সকালে সাইট ভিজিট করতে আগ্রহী', 1792926666701, 1792926666701);
INSERT OR IGNORE INTO visit_status_history (id, visit_id, old_status, new_status, changed_by_user_id, note, created_at, updated_at) VALUES ('demo_vsh_demo_vis_1', 'demo_vis_1', 'requested', 'requested', 'demo_usr_agent_epic', 'ক্রেতা শনিবার সকালে সাইট ভিজিট করতে আগ্রহী', 1793013066701, 1793013066701);
INSERT OR IGNORE INTO visits (id, property_id, buyer_id, requirement_id, preferred_date, preferred_time, assigned_user_id, status, notes, created_at, updated_at) VALUES ('demo_vis_2', 'demo_prop_2005', 'demo_usr_buyer_2', 'demo_breq_2', '2026-11-05', '03:30 PM', 'demo_usr_agent_bti', 'confirmed', 'এজেন্ট ও ক্রেতার সাথে সময় চূড়ান্ত হয়েছে', 1792926666701, 1792926666701);
INSERT OR IGNORE INTO visit_status_history (id, visit_id, old_status, new_status, changed_by_user_id, note, created_at, updated_at) VALUES ('demo_vsh_demo_vis_2', 'demo_vis_2', 'requested', 'confirmed', 'demo_usr_agent_bti', 'এজেন্ট ও ক্রেতার সাথে সময় চূড়ান্ত হয়েছে', 1793013066701, 1793013066701);
INSERT OR IGNORE INTO visits (id, property_id, buyer_id, requirement_id, preferred_date, preferred_time, assigned_user_id, status, notes, created_at, updated_at) VALUES ('demo_vis_3', 'demo_prop_2011', 'demo_usr_buyer_3', 'demo_breq_3', '2026-10-28', '04:00 PM', 'demo_usr_agent_bti', 'completed', 'ভিজিট সম্পন্ন, ক্রেতা সন্তুষ্ট এবং অফার দিতে আগ্রহী', 1792926666701, 1792926666701);
INSERT OR IGNORE INTO visit_status_history (id, visit_id, old_status, new_status, changed_by_user_id, note, created_at, updated_at) VALUES ('demo_vsh_demo_vis_3', 'demo_vis_3', 'requested', 'completed', 'demo_usr_agent_bti', 'ভিজিট সম্পন্ন, ক্রেতা সন্তুষ্ট এবং অফার দিতে আগ্রহী', 1793013066701, 1793013066701);
INSERT OR IGNORE INTO visits (id, property_id, buyer_id, requirement_id, preferred_date, preferred_time, assigned_user_id, status, notes, created_at, updated_at) VALUES ('demo_vis_4', 'demo_prop_2003', 'demo_usr_buyer_1', 'demo_breq_1', '2026-10-22', '10:00 AM', 'demo_usr_agent_cpdl', 'cancelled', 'ক্রেতার ব্যক্তিগত ব্যস্ততার কারণে বাতিল করা হয়েছে', 1792926666701, 1792926666701);
INSERT OR IGNORE INTO visit_status_history (id, visit_id, old_status, new_status, changed_by_user_id, note, created_at, updated_at) VALUES ('demo_vsh_demo_vis_4', 'demo_vis_4', 'requested', 'cancelled', 'demo_usr_agent_cpdl', 'ক্রেতার ব্যক্তিগত ব্যস্ততার কারণে বাতিল করা হয়েছে', 1793013066701, 1793013066701);

-- ============================================================================
-- 6. OFFERS (3 APPEND-ONLY OFFERS ON DEMO_PROP_2001, 1 ACCEPTED)
-- ============================================================================
INSERT OR IGNORE INTO offers (id, property_id, buyer_id, proposed_price, counter_offer, notes, status, offer_date, created_at, updated_at) VALUES ('demo_off_1', 'demo_prop_2001', 'demo_usr_buyer_1', 10500000, 11800000, 'প্রাথমিক অফার ১ কোটি ৫ লাখ টাকা', 'countered', '2026-10-15', 1792408266701, 1792408266701);
INSERT OR IGNORE INTO offers (id, property_id, buyer_id, proposed_price, counter_offer, notes, status, offer_date, created_at, updated_at) VALUES ('demo_off_2', 'demo_prop_2001', 'demo_usr_buyer_1', 11200000, 11500000, 'সংশোধিত অফার ১ কোটি ১২ লাখ টাকা', 'countered', '2026-10-18', 1792667466701, 1792667466701);
INSERT OR IGNORE INTO offers (id, property_id, buyer_id, proposed_price, counter_offer, notes, status, offer_date, created_at, updated_at) VALUES ('demo_off_3', 'demo_prop_2001', 'demo_usr_buyer_1', 11500000, NULL, 'চূড়ান্ত অফার ১ কোটি ১৫ লাখ টাকা উভয় পক্ষ কর্তৃক গৃহীত', 'accepted', '2026-10-20', 1792840266701, 1792840266701);

-- ============================================================================
-- 7. DEALS & DEAL STATUS HISTORY (2 DEALS: 1 IN_PROGRESS, 1 COMPLETED)
-- ============================================================================
INSERT OR IGNORE INTO deals (id, property_id, buyer_id, status, final_price, closing_date, notes, created_at, updated_at) VALUES ('demo_deal_1', 'demo_prop_2001', 'demo_usr_buyer_1', 'in_progress', 11500000, '2026-11-20', 'আইনগত দলিলপত্র যাচাই ও খতিয়ান ভেরিফিকেশন চলমান', 1792926666701, 1792926666701);
INSERT OR IGNORE INTO deal_status_history (id, deal_id, old_status, new_status, changed_by_user_id, notes, created_at, updated_at) VALUES ('demo_dsh_1_1', 'demo_deal_1', 'pending', 'document_verification', 'demo_usr_agent_epic', 'দলিলপত্র যাচাই শুরু হয়েছে', 1792926666701, 1792926666701);
INSERT OR IGNORE INTO deal_status_history (id, deal_id, old_status, new_status, changed_by_user_id, notes, created_at, updated_at) VALUES ('demo_dsh_1_2', 'demo_deal_1', 'document_verification', 'in_progress', 'demo_usr_agent_epic', 'আইনগত মতামত ইতিবাচক, চুক্তি সম্পাদন প্রক্রিয়াধীন', 1793272266701, 1793272266701);
INSERT OR IGNORE INTO deals (id, property_id, buyer_id, status, final_price, closing_date, notes, created_at, updated_at) VALUES ('demo_deal_2', 'demo_prop_2010', 'demo_usr_buyer_2', 'completed', 14200000, '2026-10-25', 'রেজিস্ট্রেশন ও দখল হস্তান্তর সফলভাবে সম্পন্ন হয়েছে', 1791889866701, 1791889866701);
INSERT OR IGNORE INTO deal_status_history (id, deal_id, old_status, new_status, changed_by_user_id, notes, created_at, updated_at) VALUES ('demo_dsh_2_1', 'demo_deal_2', 'in_progress', 'completed', 'demo_usr_agent_epic', 'রেজিস্ট্রি সম্পন্ন ও চাবি হস্তান্তর', 1792753866701, 1792753866701);

-- ============================================================================
-- 8. NOTIFICATIONS & SMS LOGS
-- ============================================================================
INSERT OR IGNORE INTO notifications (id, user_id, event, title, body, created_at, updated_at) VALUES ('demo_notif_1', 'demo_usr_buyer_1', 'match_found', 'নতুন ম্যাচ পাওয়া গেছে!', 'আপনার চাহিদামাফিক নাসিরাবাদে একটি আকর্ষণীয় ফ্ল্যাট তালিকাভুক্ত হয়েছে।', 1793185866701, 1793185866701);
INSERT OR IGNORE INTO notifications (id, user_id, event, title, body, created_at, updated_at) VALUES ('demo_notif_2', 'demo_usr_buyer_2', 'visit_confirmed', 'সাইট ভিজিট নিশ্চিত হয়েছে', 'আগামী ৫ নভেম্বর খুলশী প্রপার্টি ভিজিটের জন্য সময় নির্ধারিত হয়েছে।', 1793185866701, 1793185866701);
INSERT OR IGNORE INTO notifications (id, user_id, event, title, body, created_at, updated_at) VALUES ('demo_notif_3', 'demo_usr_buyer_1', 'offer_accepted', 'আপনার অফার গৃহীত হয়েছে!', 'প্রপার্টি PROP-2001 এর বিপরীতে আপনার অফার ১ কোটি ১৫ লাখ টাকা অনুমোদিত হয়েছে।', 1793185866701, 1793185866701);
INSERT OR IGNORE INTO notifications (id, user_id, event, title, body, created_at, updated_at) VALUES ('demo_notif_4', 'demo_usr_buyer_2', 'deal_completed', 'ডিল সম্পন্ন হয়েছে', 'চান্দগাঁও ফ্ল্যাটের রেজিস্ট্রি ও ডিল সফলভাবে সম্পন্ন হয়েছে।', 1793185866701, 1793185866701);
INSERT OR IGNORE INTO sms_logs (id, recipient, event, message_masked, status, retry_count, sent_at, created_at, updated_at) VALUES ('demo_sms_1', '+8801313000001', 'match_alert', 'PropertyDesk: Apnar requirement REQ-B-101 er jonno notun match pawa geche. Details dekhte login korun.', 'sent', 0, 1793272266701, 1793272266701, 1793272266701);
INSERT OR IGNORE INTO sms_logs (id, recipient, event, message_masked, status, retry_count, sent_at, created_at, updated_at) VALUES ('demo_sms_2', '+8801313000002', 'visit_schedule', 'PropertyDesk: Apnar site visit 05 Nov 03:30 PM e Khulshi property te confirm kora hoyeche.', 'sent', 0, 1793272266701, 1793272266701, 1793272266701);
INSERT OR IGNORE INTO sms_logs (id, recipient, event, message_masked, status, retry_count, sent_at, created_at, updated_at) VALUES ('demo_sms_3', '+8801313000001', 'offer_accepted', 'PropertyDesk: Abhinandan! Property PROP-2001 er jonno apnar offer grohito hoyeche.', 'sent', 0, 1793272266701, 1793272266701, 1793272266701);
INSERT OR IGNORE INTO sms_logs (id, recipient, event, message_masked, status, retry_count, sent_at, created_at, updated_at) VALUES ('demo_sms_4', '+8801313000002', 'deal_completed', 'PropertyDesk: Deal shofolbhabe shompurno hoyeche. Dhonnobad amader sathe thakar jonno.', 'sent', 0, 1793272266701, 1793272266701, 1793272266701);
