-- Migration 0006: Add users.is_demo flag and composite listing & lookup performance indexes
ALTER TABLE `users` ADD COLUMN `is_demo` integer DEFAULT 0 NOT NULL;
CREATE INDEX IF NOT EXISTS `idx_users_is_demo` ON `users` (`is_demo`);
CREATE INDEX IF NOT EXISTS `idx_prop_status_deleted_created` ON `properties` (`status`, `deleted_at`, `created_at` DESC);
CREATE INDEX IF NOT EXISTS `idx_prop_status_area_deleted` ON `properties` (`status`, `area`, `deleted_at`);
