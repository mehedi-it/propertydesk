CREATE TABLE `contact_messages` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`mobile` text NOT NULL,
	`email` text,
	`subject` text,
	`message` text NOT NULL,
	`ip_address` text,
	`status` text DEFAULT 'new' NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer
);
--> statement-breakpoint
CREATE INDEX `idx_contact_status` ON `contact_messages` (`status`);
--> statement-breakpoint
CREATE INDEX `idx_contact_ip` ON `contact_messages` (`ip_address`);
--> statement-breakpoint
CREATE INDEX `idx_contact_created` ON `contact_messages` (`created_at`);
--> statement-breakpoint
CREATE INDEX `idx_contact_deleted` ON `contact_messages` (`deleted_at`);

