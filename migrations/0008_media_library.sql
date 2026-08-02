-- Migration 0008: Centralized WordPress-style Media Library
CREATE TABLE IF NOT EXISTS `media_library` (
  `id` text PRIMARY KEY NOT NULL,
  `public_id` text NOT NULL,
  `url` text NOT NULL,
  `filename` text NOT NULL,
  `file_size` integer DEFAULT 0 NOT NULL,
  `mime_type` text DEFAULT 'image/jpeg' NOT NULL,
  `folder` text DEFAULT 'propertydesk/uploads' NOT NULL,
  `uploaded_by` text NOT NULL REFERENCES `users`(`id`) ON DELETE CASCADE,
  `role` text NOT NULL,
  `uploaded_at` integer NOT NULL,
  `deleted_at` integer
);

CREATE INDEX IF NOT EXISTS `idx_media_uploaded_by` ON `media_library` (`uploaded_by`);
CREATE INDEX IF NOT EXISTS `idx_media_public_id` ON `media_library` (`public_id`);
CREATE INDEX IF NOT EXISTS `idx_media_uploaded_at` ON `media_library` (`uploaded_at`);
CREATE INDEX IF NOT EXISTS `idx_media_deleted` ON `media_library` (`deleted_at`);

-- Backfill existing property_images into media_library so Admin sees historical uploads
INSERT OR IGNORE INTO `media_library` (
  `id`, `public_id`, `url`, `filename`, `file_size`, `mime_type`, `folder`, `uploaded_by`, `role`, `uploaded_at`, `deleted_at`
)
SELECT
  'med_' || pi.`id`,
  pi.`r2_key`,
  '/api/media/med_' || pi.`id` || '/file',
  COALESCE(pi.`file_name`, pi.`r2_key`),
  COALESCE(pi.`size_bytes`, 0),
  COALESCE(pi.`mime_type`, 'image/jpeg'),
  'propertydesk/properties',
  COALESCE(p.`submitted_by_user_id`, (SELECT `id` FROM `users` WHERE `role` = 'admin' LIMIT 1)),
  COALESCE(u.`role`, 'admin'),
  pi.`created_at`,
  pi.`deleted_at`
FROM `property_images` pi
LEFT JOIN `properties` p ON pi.`property_id` = p.`id`
LEFT JOIN `users` u ON p.`submitted_by_user_id` = u.`id`
WHERE pi.`deleted_at` IS NULL
  AND EXISTS (
    SELECT 1 FROM `users`
    WHERE `id` = COALESCE(p.`submitted_by_user_id`, (SELECT `id` FROM `users` WHERE `role` = 'admin' LIMIT 1))
  );
