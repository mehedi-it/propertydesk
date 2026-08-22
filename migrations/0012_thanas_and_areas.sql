-- Migration 0012: Chattogram 16-Thana & Area Directory + Updated Tagline/Commitment Copy
CREATE TABLE IF NOT EXISTS `thanas` (
  `id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
  `name_bn` text NOT NULL UNIQUE,
  `name_en` text NOT NULL,
  `sort_order` integer DEFAULT 0 NOT NULL,
  `is_active` integer DEFAULT 1 NOT NULL,
  `created_at` integer NOT NULL
);
CREATE INDEX IF NOT EXISTS `idx_thanas_active` ON `thanas` (`is_active`);
CREATE INDEX IF NOT EXISTS `idx_thanas_sort` ON `thanas` (`sort_order`);

CREATE TABLE IF NOT EXISTS `location_areas` (
  `id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
  `thana_id` integer NOT NULL REFERENCES `thanas`(`id`) ON DELETE CASCADE,
  `name_bn` text NOT NULL,
  `name_en` text NOT NULL,
  `is_verified_duplicate` integer DEFAULT 0 NOT NULL,
  `is_active` integer DEFAULT 1 NOT NULL,
  `created_at` integer NOT NULL
);
CREATE INDEX IF NOT EXISTS `idx_loc_areas_thana` ON `location_areas` (`thana_id`);
CREATE UNIQUE INDEX IF NOT EXISTS `idx_loc_areas_thana_name_bn` ON `location_areas` (`thana_id`, `name_bn`);

ALTER TABLE `properties` ADD COLUMN `thana_id` integer;
ALTER TABLE `properties` ADD COLUMN `location_area_id` integer;

-- Update site_content tagline & commitment copy
INSERT OR REPLACE INTO `site_content` (`key`, `lang`, `value`, `updated_at`) VALUES
  ('home_hero_title', 'bn', 'প্রপার্টি ক্রয়-বিক্রয় ও হস্তান্তরের সমন্বিত প্ল্যাটফর্ম।', strftime('%s','now') * 1000),
  ('home_hero_title', 'en', 'An integrated platform for property buying, selling, and handover.', strftime('%s','now') * 1000),
  ('home_hero_subtitle', 'bn', 'সম্পত্তি সংক্রান্ত প্রতিটি পদক্ষেপে সর্বোচ্চ গোপনীয়তা, পূর্ণ স্বচ্ছতা এবং নিরাপদ লেনদেনের নিশ্চয়তা দিতে আমরা অঙ্গীকারবদ্ধ।', strftime('%s','now') * 1000),
  ('home_hero_subtitle', 'en', 'We are committed to ensuring maximum privacy, complete transparency, and secure transactions at every step of your property journey.', strftime('%s','now') * 1000);

-- Seed 16 Chattogram Thanas
INSERT OR IGNORE INTO `thanas` (`id`, `name_bn`, `name_en`, `sort_order`, `is_active`, `created_at`) VALUES
  (1, 'কোতোয়ালী থানা', 'Kotwali Thana', 1, 1, strftime('%s','now') * 1000),
  (2, 'চকবাজার থানা', 'Chawkbazar Thana', 2, 1, strftime('%s','now') * 1000),
  (3, 'সদরঘাট থানা', 'Sadarghat Thana', 3, 1, strftime('%s','now') * 1000),
  (4, 'পাঁচলাইশ থানা', 'Panchlaish Thana', 4, 1, strftime('%s','now') * 1000),
  (5, 'খুলশী থানা', 'Khulshi Thana', 5, 1, strftime('%s','now') * 1000),
  (6, 'বায়েজিদ বোস্তামী থানা', 'Bayezid Bostami Thana', 6, 1, strftime('%s','now') * 1000),
  (7, 'ডবলমুরিং থানা', 'Double Mooring Thana', 7, 1, strftime('%s','now') * 1000),
  (8, 'বাকলিয়া থানা', 'Bakalia Thana', 8, 1, strftime('%s','now') * 1000),
  (9, 'চান্দগাঁও থানা', 'Chandgaon Thana', 9, 1, strftime('%s','now') * 1000),
  (10, 'হালিশহর থানা', 'Halishahar Thana', 10, 1, strftime('%s','now') * 1000),
  (11, 'পাহাড়তলী থানা', 'Pahartali Thana', 11, 1, strftime('%s','now') * 1000),
  (12, 'আকবরশাহ থানা', 'Akbarshah Thana', 12, 1, strftime('%s','now') * 1000),
  (13, 'বন্দর থানা', 'Bandar Thana', 13, 1, strftime('%s','now') * 1000),
  (14, 'ইপিজেড থানা', 'EPZ Thana', 14, 1, strftime('%s','now') * 1000),
  (15, 'পতেঙ্গা থানা', 'Patenga Thana', 15, 1, strftime('%s','now') * 1000),
  (16, 'কর্ণফুলী থানা', 'Karnaphuli Thana', 16, 1, strftime('%s','now') * 1000);

-- Seed Areas for all 16 Thanas
INSERT OR IGNORE INTO `location_areas` (`thana_id`, `name_bn`, `name_en`, `is_verified_duplicate`, `is_active`, `created_at`) VALUES
  -- 1. Kotwali Thana
  (1, 'নিউ মার্কেট', 'New Market', 0, 1, strftime('%s','now') * 1000),
  (1, 'রিয়াজউদ্দিন বাজার', 'Reazuddin Bazar', 0, 1, strftime('%s','now') * 1000),
  (1, 'আন্দরকিল্লা', 'Anderkilla', 0, 1, strftime('%s','now') * 1000),
  (1, 'জামালখান', 'Jamalkhan', 0, 1, strftime('%s','now') * 1000),
  (1, 'নন্দনকানন', 'Nandankanan', 0, 1, strftime('%s','now') * 1000),
  (1, 'টেরিবাজার', 'Terry Bazar', 0, 1, strftime('%s','now') * 1000),
  (1, 'পাথরঘাটা', 'Patharghata', 0, 1, strftime('%s','now') * 1000),
  (1, 'ফিরিঙ্গি বাজার', 'Firingi Bazar', 0, 1, strftime('%s','now') * 1000),
  -- 2. Chawkbazar Thana
  (2, 'চকবাজার', 'Chawkbazar', 0, 1, strftime('%s','now') * 1000),
  (2, 'কাপাসগোলা', 'Kapasgola', 0, 1, strftime('%s','now') * 1000),
  (2, 'গণি বেকারি', 'Gani Bakery', 0, 1, strftime('%s','now') * 1000),
  (2, 'মেডিকেল কলেজ এলাকা', 'Medical College Area', 0, 1, strftime('%s','now') * 1000),
  (2, 'চন্দনপুরা', 'Chandanpura', 0, 1, strftime('%s','now') * 1000),
  (2, 'কাতালগঞ্জ', 'Katalganj', 0, 1, strftime('%s','now') * 1000),
  -- 3. Sadarghat Thana
  (3, 'সদরঘাট', 'Sadarghat', 0, 1, strftime('%s','now') * 1000),
  (3, 'মাঝিরঘাট', 'Majhirghat', 0, 1, strftime('%s','now') * 1000),
  (3, 'বাংলাবাজার', 'Banglabazar', 0, 1, strftime('%s','now') * 1000),
  (3, 'মাদারবাড়ি', 'Madarbari', 0, 1, strftime('%s','now') * 1000),
  (3, 'স্টেশন রোড', 'Station Road', 0, 1, strftime('%s','now') * 1000),
  (3, 'আইস ফ্যাক্টরি রোড', 'Ice Factory Road', 0, 1, strftime('%s','now') * 1000),
  -- 4. Panchlaish Thana (কাতালগঞ্জ marked is_verified_duplicate = 1)
  (4, 'পাঁচলাইশ', 'Panchlaish', 0, 1, strftime('%s','now') * 1000),
  (4, 'কাতালগঞ্জ', 'Katalganj', 1, 1, strftime('%s','now') * 1000),
  (4, 'প্রবর্তক মোড়', 'Probortok Mor', 0, 1, strftime('%s','now') * 1000),
  (4, 'মুরাদপুর', 'Muradpur', 0, 1, strftime('%s','now') * 1000),
  (4, '২ নম্বর গেট', '2 No. Gate', 0, 1, strftime('%s','now') * 1000),
  (4, 'ওআর নিজাম রোড', 'O.R. Nizam Road', 0, 1, strftime('%s','now') * 1000),
  (4, 'মেডিকেল সেন্টার এলাকা', 'Medical Center Area', 0, 1, strftime('%s','now') * 1000),
  -- 5. Khulshi Thana
  (5, 'খুলশী', 'Khulshi', 0, 1, strftime('%s','now') * 1000),
  (5, 'দক্ষিণ খুলশী', 'South Khulshi', 0, 1, strftime('%s','now') * 1000),
  (5, 'উত্তর খুলশী', 'North Khulshi', 0, 1, strftime('%s','now') * 1000),
  (5, 'ঝাউতলা', 'Jhautala', 0, 1, strftime('%s','now') * 1000),
  (5, 'ফয়েজ লেক', 'Foy''s Lake', 0, 1, strftime('%s','now') * 1000),
  (5, 'পাহাড়িকা আবাসিক', 'Paharika R/A', 0, 1, strftime('%s','now') * 1000),
  -- 6. Bayezid Bostami Thana
  (6, 'বায়েজিদ বোস্তামী', 'Bayezid Bostami', 0, 1, strftime('%s','now') * 1000),
  (6, 'অক্সিজেন মোড়', 'Oxygen Mor', 0, 1, strftime('%s','now') * 1000),
  (6, 'শেরশাহ', 'Shershah', 0, 1, strftime('%s','now') * 1000),
  (6, 'রৌফাবাদ', 'Roufabad', 0, 1, strftime('%s','now') * 1000),
  (6, 'বালুছড়া', 'Baluchara', 0, 1, strftime('%s','now') * 1000),
  (6, 'ক্যান্টনমেন্ট এলাকা', 'Cantonment Area', 0, 1, strftime('%s','now') * 1000),
  (6, 'আতুরার ডিপো', 'Aturar Depo', 0, 1, strftime('%s','now') * 1000),
  (6, 'আমিন জুট মিলস এলাকা', 'Amin Jute Mills Area', 0, 1, strftime('%s','now') * 1000),
  (6, 'জালালাবাদ', 'Jalalabad', 0, 1, strftime('%s','now') * 1000),
  -- 7. Double Mooring Thana
  (7, 'আগ্রাবাদ', 'Agrabad', 0, 1, strftime('%s','now') * 1000),
  (7, 'আগ্রাবাদ বাণিজ্যিক এলাকা', 'Agrabad Commercial Area', 0, 1, strftime('%s','now') * 1000),
  (7, 'চৌমুহনী', 'Chowmuhani', 0, 1, strftime('%s','now') * 1000),
  (7, 'দেওয়ানহাট', 'Dewanhat', 0, 1, strftime('%s','now') * 1000),
  (7, 'পাঠানটুলী', 'Pathantooly', 0, 1, strftime('%s','now') * 1000),
  (7, 'মনসুরাবাদ', 'Mansurabad', 0, 1, strftime('%s','now') * 1000),
  (7, 'মোগলটুলী', 'Mogaltuly', 0, 1, strftime('%s','now') * 1000),
  (7, 'বেপারীপাড়া', 'Beparipara', 0, 1, strftime('%s','now') * 1000),
  (7, 'সিডিএ আবাসিক এলাকা', 'CDA R/A', 0, 1, strftime('%s','now') * 1000),
  -- 8. Bakalia Thana
  (8, 'বাকলিয়া', 'Bakalia', 0, 1, strftime('%s','now') * 1000),
  (8, 'চাক্তাই', 'Chaktai', 0, 1, strftime('%s','now') * 1000),
  (8, 'খাতুনগঞ্জ', 'Khatunganj', 0, 1, strftime('%s','now') * 1000),
  (8, 'রাজাখালী', 'Rajakhali', 0, 1, strftime('%s','now') * 1000),
  (8, 'কালামিয়ার বাজার', 'Kalamiar Bazar', 0, 1, strftime('%s','now') * 1000),
  (8, 'মিয়ার বাপের মসজিদ এলাকা', 'Miar Baper Mosque Area', 0, 1, strftime('%s','now') * 1000),
  (8, 'শাহ আমানত সেতু সংলগ্ন এলাকা', 'Shah Amanat Bridge Area', 0, 1, strftime('%s','now') * 1000),
  (8, 'বগার বিল', 'Bagar Bil', 0, 1, strftime('%s','now') * 1000),
  -- 9. Chandgaon Thana
  (9, 'বহদ্দরহাট', 'Bahaddarhat', 0, 1, strftime('%s','now') * 1000),
  (9, 'চান্দগাঁও আবাসিক এলাকা', 'Chandgaon R/A', 0, 1, strftime('%s','now') * 1000),
  (9, 'শমসের পাড়া', 'Shamsher Para', 0, 1, strftime('%s','now') * 1000),
  (9, 'মৌলভী পুকুর পাড়', 'Moulavi Pukur Par', 0, 1, strftime('%s','now') * 1000),
  (9, 'কালুরঘাট', 'Kalurghat', 0, 1, strftime('%s','now') * 1000),
  (9, 'কাপ্তাই রাস্তার মাথা', 'Kaptai Rastar Matha', 0, 1, strftime('%s','now') * 1000),
  (9, 'মোহরা', 'Mohra', 0, 1, strftime('%s','now') * 1000),
  (9, 'হাজীরপুল', 'Hajirpul', 0, 1, strftime('%s','now') * 1000),
  -- 10. Halishahar Thana
  (10, 'হালিশহর', 'Halishahar', 0, 1, strftime('%s','now') * 1000),
  (10, 'বড়পোল', 'Baropol', 0, 1, strftime('%s','now') * 1000),
  (10, 'ছোটপোল', 'Chotopol', 0, 1, strftime('%s','now') * 1000),
  (10, 'হালিশহর হাউজিং এস্টেট', 'Halishahar Housing Estate', 0, 1, strftime('%s','now') * 1000),
  (10, 'রামপুর', 'Rampur', 0, 1, strftime('%s','now') * 1000),
  (10, 'মধ্যম হালিশহর', 'Middle Halishahar', 0, 1, strftime('%s','now') * 1000),
  (10, 'আনন্দবাজার', 'Anandabazar', 0, 1, strftime('%s','now') * 1000),
  (10, 'নয়াবাজার', 'Noyabazar', 0, 1, strftime('%s','now') * 1000),
  -- 11. Pahartali Thana
  (11, 'পাহাড়তলী', 'Pahartali', 0, 1, strftime('%s','now') * 1000),
  (11, 'অলংকার মোড়', 'Alankar Mor', 0, 1, strftime('%s','now') * 1000),
  (11, 'সাগরিকা', 'Sagarika', 0, 1, strftime('%s','now') * 1000),
  (11, 'সরাইপাড়া', 'Saraipara', 0, 1, strftime('%s','now') * 1000),
  (11, 'হাজী ক্যাম্প', 'Haji Camp', 0, 1, strftime('%s','now') * 1000),
  (11, 'দক্ষিণ কাট্টলী', 'South Kattali', 0, 1, strftime('%s','now') * 1000),
  (11, '১২ নম্বর সিগন্যাল এলাকা', '12 No. Signal Area', 0, 1, strftime('%s','now') * 1000),
  -- 12. Akbarshah Thana
  (12, 'আকবরশাহ', 'Akbarshah', 0, 1, strftime('%s','now') * 1000),
  (12, 'এ কে খান মোড়', 'A.K. Khan Mor', 0, 1, strftime('%s','now') * 1000),
  (12, 'উত্তর কাট্টলী', 'North Kattali', 0, 1, strftime('%s','now') * 1000),
  (12, 'কর্নেলহাট', 'Colonelhat', 0, 1, strftime('%s','now') * 1000),
  (12, 'সিটি গেট', 'City Gate', 0, 1, strftime('%s','now') * 1000),
  (12, 'বিশ্বকলোনি', 'Biswa Colony', 0, 1, strftime('%s','now') * 1000),
  (12, 'ফিরোজশাহ কলোনি', 'Firozshah Colony', 0, 1, strftime('%s','now') * 1000),
  (12, 'বেলতলী ঘোনা', 'Beltoli Ghona', 0, 1, strftime('%s','now') * 1000),
  -- 13. Bandar Thana
  (13, 'বন্দর', 'Bandar', 0, 1, strftime('%s','now') * 1000),
  (13, 'নিমতলা', 'Nimtala', 0, 1, strftime('%s','now') * 1000),
  (13, 'কলসী দিঘি', 'Kolsi Dighi', 0, 1, strftime('%s','now') * 1000),
  (13, 'কাস্টমস এলাকা', 'Customs Area', 0, 1, strftime('%s','now') * 1000),
  (13, 'নিউমুরিং', 'New Mooring', 0, 1, strftime('%s','now') * 1000),
  (13, 'বন্দর আবাসিক', 'Bandar R/A', 0, 1, strftime('%s','now') * 1000),
  -- 14. EPZ Thana
  (14, 'ইপিজেড', 'EPZ', 0, 1, strftime('%s','now') * 1000),
  (14, 'সল্টগোলা', 'Saltgola', 0, 1, strftime('%s','now') * 1000),
  (14, 'বন্দরটিলা', 'Bandartila', 0, 1, strftime('%s','now') * 1000),
  (14, 'সিমেন্ট ক্রসিং', 'Cement Crossing', 0, 1, strftime('%s','now') * 1000),
  (14, 'দক্ষিণ হালিশহর', 'South Halishahar', 0, 1, strftime('%s','now') * 1000),
  -- 15. Patenga Thana
  (15, 'পতেঙ্গা', 'Patenga', 0, 1, strftime('%s','now') * 1000),
  (15, 'পতেঙ্গা সমুদ্রসৈকত', 'Patenga Sea Beach', 0, 1, strftime('%s','now') * 1000),
  (15, 'বিমানবন্দর এলাকা', 'Airport Area', 0, 1, strftime('%s','now') * 1000),
  (15, 'কাঠগড়', 'Katghar', 0, 1, strftime('%s','now') * 1000),
  (15, 'নেভাল একাডেমি সংলগ্ন এলাকা', 'Naval Academy Area', 0, 1, strftime('%s','now') * 1000),
  -- 16. Karnaphuli Thana
  (16, 'কর্ণফুলী', 'Karnaphuli', 0, 1, strftime('%s','now') * 1000),
  (16, 'মইজ্জারটেক', 'Moijjartek', 0, 1, strftime('%s','now') * 1000),
  (16, 'শিকলবাহা', 'Shikalbaha', 0, 1, strftime('%s','now') * 1000),
  (16, 'চরলক্ষ্যা', 'Charlakshya', 0, 1, strftime('%s','now') * 1000),
  (16, 'চরপাথরঘাটা', 'Charpatharghata', 0, 1, strftime('%s','now') * 1000),
  (16, 'ডাঙ্গারচর', 'Dangarchar', 0, 1, strftime('%s','now') * 1000);
