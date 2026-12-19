-- Migration 0011: Update hero & workflow copy in site_content for both bn and en
INSERT OR REPLACE INTO `site_content` (`key`, `lang`, `value`, `updated_at`) VALUES
  ('home_hero_badge', 'bn', 'জমি, ফ্ল্যাট ও বিল্ডিং ক্রয়-বিক্রয়ের বিশ্বস্ত প্রতিষ্ঠান', strftime('%s','now') * 1000),
  ('home_hero_badge', 'en', 'Trusted Institution for Land, Flat & Building Buy-Sell', strftime('%s','now') * 1000),
  ('home_hero_title', 'bn', 'জমি কেনা-বেচা ও ডেভেলপমেন্টের বিশ্বস্ত প্রতিষ্ঠান', strftime('%s','now') * 1000),
  ('home_hero_title', 'en', 'Your Trusted Partner for Land Buy, Sell & Development', strftime('%s','now') * 1000),
  ('home_hero_subtitle', 'bn', 'চট্টগ্রামে জমি, প্লট, ফ্ল্যাট ও বিল্ডিং ক্রয়-বিক্রয় এবং ডেভেলপমেন্ট প্রোজেক্টের নির্ভরযোগ্য মাধ্যম। মালিক ও ক্রেতার সম্পূর্ণ গোপনীয়তা রক্ষা করে সরাসরি ও নিরাপদ লেনদেনের নিশ্চয়তা।', strftime('%s','now') * 1000),
  ('home_hero_subtitle', 'en', 'A reliable platform for buying, selling, and developing land, plots, flats, and buildings in Chattogram—ensuring direct, secure transactions with complete owner and buyer privacy.', strftime('%s','now') * 1000),
  ('home_workflow_title', 'bn', 'কীভাবে কাজ করে প্রপার্টিডেস্ক', strftime('%s','now') * 1000),
  ('home_workflow_title', 'en', 'How PropertyDesk Works', strftime('%s','now') * 1000);
