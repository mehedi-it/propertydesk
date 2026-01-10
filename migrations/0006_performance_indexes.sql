-- Migration 0006: Composite listing & lookup performance indexes
CREATE INDEX IF NOT EXISTS `idx_prop_status_deleted_created` ON `properties` (`status`, `deleted_at`, `created_at` DESC);
CREATE INDEX IF NOT EXISTS `idx_prop_status_area_deleted` ON `properties` (`status`, `area`, `deleted_at`);

