CREATE TABLE IF NOT EXISTS `site_content` (
	`key` text NOT NULL,
	`lang` text DEFAULT 'bn' NOT NULL,
	`value` text NOT NULL,
	`updated_by` text REFERENCES `users`(`id`),
	`updated_at` integer NOT NULL,
	PRIMARY KEY(`key`, `lang`)
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS `idx_site_content_key_lang` ON `site_content` (`key`, `lang`);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `idx_site_content_key` ON `site_content` (`key`);

