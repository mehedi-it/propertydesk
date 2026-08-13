-- Migration 0009: Hierarchical Categories + Dual Agent Follow-Up CRM
-- 1. Extend categories with parent_id and icon
ALTER TABLE `categories` ADD COLUMN `parent_id` text;
ALTER TABLE `categories` ADD COLUMN `icon` text DEFAULT 'category';
CREATE INDEX IF NOT EXISTS `idx_cat_parent` ON `categories` (`parent_id`);

-- Deactivate old flat duplicates so exact 4-category hierarchy is clean (without breaking FKs)
UPDATE `categories` SET `is_active` = 0 WHERE `id` IN ('land', 'apartment', 'development-land', 'developer-project');

-- Seed exact 4 Main Categories & Sub-Categories in strict order
INSERT OR REPLACE INTO `categories` (`id`, `parent_id`, `name_en`, `name_bn`, `description`, `icon`, `sort_order`, `is_active`, `created_at`, `updated_at`) VALUES
  ('plot', NULL, 'Plot', 'প্লট', 'Commercial and residential plots', 'landscape', 1, 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('commercial-plot', 'plot', 'Commercial Plot', 'বাণিজ্যিক প্লট', 'Commercial plots in prime business zones', 'storefront', 1, 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('residential-plot', 'plot', 'Residential Plot', 'আবাসিক প্লট', 'Residential plots ready for construction', 'home', 2, 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),

  ('flat', NULL, 'Flat', 'ফ্ল্যাট', 'Residential and commercial apartments', 'apartment', 2, 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('residential-flat', 'flat', 'Residential Flat', 'আবাসিক ফ্ল্যাট', 'Ready and ongoing residential apartments', 'apartment', 1, 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('commercial-flat', 'flat', 'Commercial Flat', 'বাণিজ্যিক ফ্ল্যাট', 'Commercial office floors and suites', 'business', 2, 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),

  ('building', NULL, 'Building', 'ভবন', 'Full residential and commercial buildings', 'domain', 3, 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('commercial-building', 'building', 'Commercial', 'বাণিজ্যিক', 'Commercial towers and shopping complexes', 'corporate_fare', 1, 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('residential-building', 'building', 'Residential', 'আবাসিক', 'Complete residential multi-storey buildings', 'location_city', 2, 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),
  ('commercial-residential-building', 'building', 'Commercial & Residential', 'বাণিজ্যিক ও আবাসিক', 'Mixed-use commercial and residential buildings', 'domain_add', 3, 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000),

  ('development-project', NULL, 'Development Project', 'উন্নয়ন প্রকল্প', 'Joint venture and land development projects', 'handshake', 4, 1, strftime('%s','now') * 1000, strftime('%s','now') * 1000);

-- 2. Dual Agent System & Contact-Style Follow-Up CRM
CREATE TABLE IF NOT EXISTS `partner_companies` (
  `id` text PRIMARY KEY NOT NULL,
  `name` text NOT NULL,
  `address` text,
  `area` text,
  `phone` text,
  `website` text,
  `notes` text,
  `is_active` integer DEFAULT 1 NOT NULL,
  `created_at` integer NOT NULL,
  `updated_at` integer NOT NULL,
  `deleted_at` integer
);
CREATE INDEX IF NOT EXISTS `idx_pcomp_active` ON `partner_companies` (`is_active`);
CREATE INDEX IF NOT EXISTS `idx_pcomp_deleted` ON `partner_companies` (`deleted_at`);

CREATE TABLE IF NOT EXISTS `partner_contacts` (
  `id` text PRIMARY KEY NOT NULL,
  `company_id` text NOT NULL REFERENCES `partner_companies`(`id`) ON DELETE CASCADE,
  `name` text NOT NULL,
  `designation` text,
  `mobile` text NOT NULL,
  `whatsapp` text,
  `email` text,
  `notes` text,
  `created_at` integer NOT NULL,
  `updated_at` integer NOT NULL,
  `deleted_at` integer
);
CREATE INDEX IF NOT EXISTS `idx_pcon_company` ON `partner_contacts` (`company_id`);
CREATE INDEX IF NOT EXISTS `idx_pcon_deleted` ON `partner_contacts` (`deleted_at`);

CREATE TABLE IF NOT EXISTS `partner_projects` (
  `id` text PRIMARY KEY NOT NULL,
  `company_id` text NOT NULL REFERENCES `partner_companies`(`id`) ON DELETE CASCADE,
  `contact_id` text REFERENCES `partner_contacts`(`id`) ON DELETE SET NULL,
  `name` text NOT NULL,
  `location` text,
  `category` text,
  `price_terms` text,
  `commission_terms` text,
  `status` text DEFAULT 'active' NOT NULL,
  `created_at` integer NOT NULL,
  `updated_at` integer NOT NULL,
  `deleted_at` integer
);
CREATE INDEX IF NOT EXISTS `idx_pproj_company` ON `partner_projects` (`company_id`);
CREATE INDEX IF NOT EXISTS `idx_pproj_contact` ON `partner_projects` (`contact_id`);
CREATE INDEX IF NOT EXISTS `idx_pproj_deleted` ON `partner_projects` (`deleted_at`);

CREATE TABLE IF NOT EXISTS `sub_agents` (
  `id` text PRIMARY KEY NOT NULL,
  `name` text NOT NULL,
  `mobile` text NOT NULL,
  `whatsapp` text,
  `working_area` text,
  `specialty` text,
  `assigned_leads` text,
  `commission_notes` text,
  `is_active` integer DEFAULT 1 NOT NULL,
  `created_at` integer NOT NULL,
  `updated_at` integer NOT NULL,
  `deleted_at` integer
);
CREATE INDEX IF NOT EXISTS `idx_subagent_active` ON `sub_agents` (`is_active`);
CREATE INDEX IF NOT EXISTS `idx_subagent_deleted` ON `sub_agents` (`deleted_at`);

CREATE TABLE IF NOT EXISTS `agent_follow_ups` (
  `id` text PRIMARY KEY NOT NULL,
  `target_type` text NOT NULL,
  `target_id` text NOT NULL,
  `company_id` text,
  `note` text NOT NULL,
  `priority_status` text DEFAULT 'upcoming' NOT NULL,
  `next_follow_up_at` integer,
  `created_by` text REFERENCES `users`(`id`),
  `created_at` integer NOT NULL,
  `deleted_at` integer
);
CREATE INDEX IF NOT EXISTS `idx_afup_target` ON `agent_follow_ups` (`target_type`, `target_id`);
CREATE INDEX IF NOT EXISTS `idx_afup_next` ON `agent_follow_ups` (`next_follow_up_at`);
CREATE INDEX IF NOT EXISTS `idx_afup_deleted` ON `agent_follow_ups` (`deleted_at`);
