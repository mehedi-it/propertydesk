-- ============================================================================
-- PropertyDesk Initial Seed Data
-- ============================================================================

-- 1. System Settings (Admin-editable tolerances, size units, and PIN rules)
INSERT OR REPLACE INTO settings (id, key, value, description, category, created_at, updated_at) VALUES
  ('set_price_tolerance', 'price_tolerance_pct', '50', 'Partial match price tolerance percentage (widens budget range by ±50%)', 'matching', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('set_size_tolerance', 'size_tolerance_pct', '20', 'Partial match size tolerance percentage (widens size range by ±20%)', 'matching', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('set_pin_expiry', 'pin_expiry_hours', '48', 'Temporary login PIN expiry in hours if unused', 'auth', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('set_pin_cooldown', 'pin_resend_cooldown_seconds', '60', 'Cooldown period between PIN resend requests in seconds', 'auth', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('set_pin_max_attempts', 'pin_max_wrong_attempts', '5', 'Maximum wrong PIN attempts before temporary account lock', 'auth', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('set_lock_duration', 'account_lock_minutes', '15', 'Temporary lock duration in minutes after exceeding wrong attempts', 'auth', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('set_unit_katha', 'unit_katha_to_sqft', '720', 'Conversion factor: 1 Katha = 720 sqft', 'units', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('set_unit_shatak', 'unit_shatak_to_sqft', '435.6', 'Conversion factor: 1 Shatak / Decimal = 435.6 sqft', 'units', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('set_unit_bigha', 'unit_bigha_to_sqft', '14400', 'Conversion factor: 1 Bigha = 20 Katha = 14,400 sqft', 'units', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('set_unit_sqm', 'unit_sqm_to_sqft', '10.7639', 'Conversion factor: 1 Square Meter = 10.7639 sqft', 'units', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('set_unit_sqft', 'unit_sqft_to_sqft', '1', 'Conversion factor: 1 Sqft = 1 sqft', 'units', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('set_sms_enabled', 'sms_enabled', 'true', 'Global toggle for outgoing SMS dispatches', 'sms', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('set_admin_mobile', 'admin_alert_mobile', '+8801712345678', 'Designated admin mobile number for operational SMS alerts', 'admin', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('set_auto_match', 'auto_match_enabled', 'true', 'Automatic match generation on property/requirement change', 'matching', strftime('%s','now') * 1000, strftime('%s','now') * 1000);

-- 2. Property Categories (Section 5.1)
INSERT OR REPLACE INTO categories (id, name_en, name_bn, description, sort_order, is_active, created_at, updated_at) VALUES
  ('land', 'Land', 'জমি', 'General raw land and agricultural plots', 1, 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('residential-plot', 'Residential Plot', 'আবাসিক প্লট', 'Residential plotted land ready for construction', 2, 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('commercial-plot', 'Commercial Plot', 'বাণিজ্যিক প্লট', 'High-value plots in designated commercial zones', 3, 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('apartment', 'Flat / Apartment', 'ফ্ল্যাট / অ্যাপার্টমেন্ট', 'Ready and ongoing residential apartments', 4, 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('residential-building', 'Residential Building', 'আবাসিক ভবন', 'Complete residential multi-storey building', 5, 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('commercial-building', 'Commercial Building', 'বাণিজ্যিক ভবন', 'Commercial corporate spaces, shopping towers', 6, 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('development-land', 'Land for Development (JV)', 'উন্নয়ন উপযোগী জমি (JV)', 'Land available for joint venture development', 7, 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('developer-project', 'Developer Project', 'ডেভেলপার প্রকল্প', 'Comprehensive developer residential or mixed project', 8, 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);

-- 3. Chattogram Areas & Jurisdictions
INSERT OR REPLACE INTO areas (id, name_en, name_bn, upazila, district, division, is_active, created_at, updated_at) VALUES
  ('agrabad', 'Agrabad Commercial Area', 'আগ্রাবাদ সি/এ', 'Double Mooring', 'Chattogram', 'Chattogram', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('gec-circle', 'GEC Circle', 'জিইসি মোড়', 'Panchlaish', 'Chattogram', 'Chattogram', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('khulshi', 'Khulshi', 'খুলশী', 'Khulshi', 'Chattogram', 'Chattogram', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('south-khulshi', 'South Khulshi', 'দক্ষিণ খুলশী', 'Khulshi', 'Chattogram', 'Chattogram', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('nasirabad', 'Nasirabad Housing Society', 'নাসিরাবাদ হাউজিং সোসাইটি', 'Panchlaish', 'Chattogram', 'Chattogram', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('panchlaish', 'Panchlaish R/A', 'পাঁচলাইশ আ/এ', 'Panchlaish', 'Chattogram', 'Chattogram', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('halishahar', 'Halishahar H/E', 'হালিশহর এইচ/ই', 'Halishahar', 'Chattogram', 'Chattogram', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('chawkbazar', 'Chawkbazar', 'চকবাজার', 'Bakalia', 'Chattogram', 'Chattogram', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('chandgaon', 'Chandgaon R/A', 'চান্দগাঁও আ/এ', 'Chandgaon', 'Chattogram', 'Chattogram', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('kotwali', 'Kotwali / Anderkilla', 'কোতোয়ালী / আন্দরকিল্লা', 'Kotwali', 'Chattogram', 'Chattogram', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('bayazid', 'Bayazid Bostami', 'বায়েজিদ বোস্তামী', 'Bayazid', 'Chattogram', 'Chattogram', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('muradpur', 'Muradpur', 'মুরাদপুর', 'Panchlaish', 'Chattogram', 'Chattogram', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);

-- 4. Institutional Partner Companies
INSERT OR REPLACE INTO agent_companies (id, name, code, license_no, contact_person, phone, email, address, is_verified, created_at, updated_at) VALUES
  ('comp_epic', 'EPIC Properties Limited', 'epic', 'CTG-DEV-001', 'Managing Director', '+8801711000001', 'info@epic.com.bd', 'Epic Center, 19 Barik Building, Agrabad, Chattogram', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('comp_bti', 'Building Technology & Ideas (bti)', 'bti', 'CTG-DEV-002', 'Head of Sales', '+8801711000002', 'info@btibd.com', 'bti Landmark, Nasirabad, Chattogram', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('comp_cpdl', 'CPDL Real Estate', 'cpdl', 'CTG-DEV-003', 'Operations Director', '+8801711000003', 'info@cpdl.com.bd', 'CPDL Complex, GEC Circle, Chattogram', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('comp_other', 'Independent / Private Brokerage', 'other', 'CTG-AGT-GEN', 'Executive Desk', '+8801711000099', 'info@mehediit.com', 'Bay Commercial Center, Level 5, Chattogram', 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);

-- 5. Seed Super Admin User (PIN hashed: PBKDF2-SHA256)
-- Temporary PIN: 483713 (Printed in terminal during seed execution)
INSERT OR REPLACE INTO users (id, mobile, name, email, role, account_status, language, created_at, updated_at) VALUES
  ('usr_admin_master', '+8801700000001', 'Super Admin PropertyDesk', 'admin@propertydesk.mehediit.com', 'admin', 'approved', 'bn', strftime('%s','now') * 1000, strftime('%s','now') * 1000);

-- 6. Seed Admin PIN Credential (Hashed with PBKDF2, NEVER plain text)
INSERT OR REPLACE INTO pin_credentials (id, user_id, pin_hash, pin_expires_at, failed_attempts, locked_until, created_at, updated_at) VALUES
  ('pin_admin_master', 'usr_admin_master', 'pbkdf2$100000$f0fc9609d4edcbec7b14ca7d29c5e751$a43ce6ba3efdfe5eeb05703c547d86109484a93345ef3e7c58f817245d2cab5f', (strftime('%s','now') + 172800) * 1000, 0, NULL, strftime('%s','now') * 1000, strftime('%s','now') * 1000);

-- 7. Seed Active Properties for Public and Testing
INSERT OR REPLACE INTO properties (
  id, display_id, owner_user_id, submitted_by_user_id, category_id, category, purpose,
  private_title, auto_label, division, district, upazila, area, area_id,
  block, road_no, sector, full_address,
  size_value, size_unit, size_sqft, asking_price, price_type, negotiable, bottom_price,
  description, road_width, facing, corner, condition, utilities, legal_status,
  verification_status, public_fields, status, created_at, updated_at
) VALUES
(
  'prop_seed_1024', 'PROP-1024', 'usr_admin_master', 'usr_admin_master', 'residential-plot', 'residential-plot', 'sale',
  'Commercial cum Residential Plot in Agrabad C/A', 'আবাসিক প্লট, ৫ কাঠা, আগ্রাবাদ সি/এ', 'Chattogram', 'Chattogram', 'Double Mooring', 'Agrabad Commercial Area', 'agrabad',
  'Block B', 'Road 12', 'Sector 1', 'Plot 45, Road 12, Agrabad Commercial Area, Chattogram',
  5, 'katha', 3600, 12500000, 'total', 1, 11500000,
  'উন্নত আবাসিক জোন, গ্যাস ও বিদ্যুৎ সংযোগের সুব্যবস্থা সম্বলিত নিষ্কন্টক প্লট।', 40, 'দক্ষিণমুখী', 0, 'রেডি প্লট', 'বিদ্যুৎ, পানি ও গ্যাস সংযোগ বিদ্যমান', 'খতিয়ান ও নামজারি সম্পূর্ণ',
  'verified', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', strftime('%s','now') * 1000, strftime('%s','now') * 1000
),
(
  'prop_seed_1088', 'PROP-1088', 'usr_admin_master', 'usr_admin_master', 'development-land', 'development-land', 'development',
  'High Value Land for JV Development South Khulshi', 'উন্নয়ন উপযোগী জমি, ১২ কাঠা, দক্ষিণ খুলশী', 'Chattogram', 'Chattogram', 'Khulshi', 'South Khulshi', 'south-khulshi',
  'Block A', 'Road 3', 'Sector 2', 'South Khulshi Residential, Road 3, Chattogram',
  12, 'katha', 8640, 50000000, 'total', 1, 45000000,
  'টপ-টিয়ার রিয়েল এস্টেট ডেভেলপার কোম্পানির সাথে যৌথ উদ্যোগে বহুতল ভবন নির্মাণের জন্য ৫০:৫০ অনুপাতে উন্নয়ন উপযোগী জমি।', 60, 'উত্তরমুখী', 1, 'ডেভেলপার রেডি', 'সব ধরনের সরকারি ইউটিলিটি বিদ্যমান', 'সিডিএ অনাপত্তি ও খাজনা পরিশোধিত',
  'verified', '["display_id","category","location","price","size","road_width","facing","corner","condition","utilities","description","verification_badge"]', 'active', strftime('%s','now') * 1000, strftime('%s','now') * 1000
);


