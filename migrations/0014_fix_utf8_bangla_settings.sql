-- Migration 0014: Ensure UTF-8 Bangla strings in settings & categories
INSERT OR REPLACE INTO settings (id, key, value, description, category, created_at, updated_at) VALUES
  ('set_site_title_bn', 'site_title_bn', 'প্রপার্টিডেস্ক', 'Bangla Site Title', 'branding', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('set_site_tagline_bn', 'site_tagline_bn', 'প্রপার্টি ক্রয়-বিক্রয় ও হস্তান্তরের সমন্বিত প্ল্যাটফর্ম।', 'Bangla Tagline', 'branding', strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('set_office_addr', 'office_address', 'চকবাজার, চট্টগ্রাম, বাংলাদেশ।', 'Demo Office Address', 'contact', strftime('%s','now') * 1000, strftime('%s','now') * 1000);

UPDATE categories SET name_bn = 'জমি' WHERE id = 'land';
UPDATE categories SET name_bn = 'ফ্ল্যাট / অ্যাপার্টমেন্ট' WHERE id = 'apartment';
UPDATE categories SET name_bn = 'উন্নয়ন উপযোগী জমি (JV)' WHERE id = 'development-land';
UPDATE categories SET name_bn = 'ডেভেলপার প্রকল্প' WHERE id = 'developer-project';
