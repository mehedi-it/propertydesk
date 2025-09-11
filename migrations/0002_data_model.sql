CREATE TABLE `agent_companies` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`code` text NOT NULL,
	`license_no` text,
	`contact_person` text,
	`phone` text,
	`email` text,
	`address` text,
	`is_verified` integer DEFAULT 1 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer
);
--> statement-breakpoint
CREATE UNIQUE INDEX `agent_companies_code_unique` ON `agent_companies` (`code`);--> statement-breakpoint
CREATE INDEX `idx_comp_code` ON `agent_companies` (`code`);--> statement-breakpoint
CREATE INDEX `idx_comp_deleted` ON `agent_companies` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `agent_profiles` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`company_id` text,
	`company_name` text,
	`agent_license` text,
	`experience_years` integer,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`company_id`) REFERENCES `agent_companies`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `idx_agent_user_id` ON `agent_profiles` (`user_id`);--> statement-breakpoint
CREATE INDEX `idx_agent_company_id` ON `agent_profiles` (`company_id`);--> statement-breakpoint
CREATE INDEX `idx_agent_deleted` ON `agent_profiles` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `areas` (
	`id` text PRIMARY KEY NOT NULL,
	`name_en` text NOT NULL,
	`name_bn` text NOT NULL,
	`upazila` text NOT NULL,
	`district` text DEFAULT 'Chattogram' NOT NULL,
	`division` text DEFAULT 'Chattogram' NOT NULL,
	`is_active` integer DEFAULT 1 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer
);
--> statement-breakpoint
CREATE INDEX `idx_area_upazila` ON `areas` (`upazila`);--> statement-breakpoint
CREATE INDEX `idx_area_name_en` ON `areas` (`name_en`);--> statement-breakpoint
CREATE INDEX `idx_area_is_active` ON `areas` (`is_active`);--> statement-breakpoint
CREATE INDEX `idx_area_deleted` ON `areas` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `audit_logs` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text,
	`action` text NOT NULL,
	`record_type` text NOT NULL,
	`record_id` text NOT NULL,
	`previous_value` text,
	`updated_value` text,
	`ip_address` text,
	`user_agent` text,
	`reason` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `idx_audit_user` ON `audit_logs` (`user_id`);--> statement-breakpoint
CREATE INDEX `idx_audit_record` ON `audit_logs` (`record_type`,`record_id`);--> statement-breakpoint
CREATE INDEX `idx_audit_created` ON `audit_logs` (`created_at`);--> statement-breakpoint
CREATE INDEX `idx_audit_deleted` ON `audit_logs` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `buyer_requirements` (
	`id` text PRIMARY KEY NOT NULL,
	`display_id` text NOT NULL,
	`buyer_id` text NOT NULL,
	`category` text NOT NULL,
	`category_id` text,
	`areas` text NOT NULL,
	`budget_mode` text DEFAULT 'total' NOT NULL,
	`budget_min` real,
	`budget_max` real NOT NULL,
	`size_mode` text DEFAULT 'range' NOT NULL,
	`size_min` real,
	`size_max` real NOT NULL,
	`size_unit` text DEFAULT 'katha' NOT NULL,
	`size_min_sqft` real,
	`size_max_sqft` real NOT NULL,
	`road_width_min` real,
	`features` text,
	`timeline` text,
	`comments` text,
	`status` text DEFAULT 'active' NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	FOREIGN KEY (`buyer_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`category_id`) REFERENCES `categories`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `buyer_requirements_display_id_unique` ON `buyer_requirements` (`display_id`);--> statement-breakpoint
CREATE INDEX `idx_breq_buyer` ON `buyer_requirements` (`buyer_id`);--> statement-breakpoint
CREATE INDEX `idx_breq_category` ON `buyer_requirements` (`category`);--> statement-breakpoint
CREATE INDEX `idx_breq_status` ON `buyer_requirements` (`status`);--> statement-breakpoint
CREATE INDEX `idx_breq_budget` ON `buyer_requirements` (`budget_max`);--> statement-breakpoint
CREATE INDEX `idx_breq_size` ON `buyer_requirements` (`size_max_sqft`);--> statement-breakpoint
CREATE INDEX `idx_breq_deleted` ON `buyer_requirements` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `categories` (
	`id` text PRIMARY KEY NOT NULL,
	`name_en` text NOT NULL,
	`name_bn` text NOT NULL,
	`description` text,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`is_active` integer DEFAULT 1 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer
);
--> statement-breakpoint
CREATE INDEX `idx_cat_is_active` ON `categories` (`is_active`);--> statement-breakpoint
CREATE INDEX `idx_cat_deleted` ON `categories` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `deal_status_history` (
	`id` text PRIMARY KEY NOT NULL,
	`deal_id` text NOT NULL,
	`old_status` text NOT NULL,
	`new_status` text NOT NULL,
	`changed_by_user_id` text,
	`notes` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	FOREIGN KEY (`deal_id`) REFERENCES `deals`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`changed_by_user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `idx_dhist_deal_id` ON `deal_status_history` (`deal_id`);--> statement-breakpoint
CREATE INDEX `idx_dhist_deleted` ON `deal_status_history` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `deals` (
	`id` text PRIMARY KEY NOT NULL,
	`property_id` text NOT NULL,
	`buyer_id` text NOT NULL,
	`status` text DEFAULT 'in_progress' NOT NULL,
	`final_price` real,
	`closing_date` text,
	`notes` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	FOREIGN KEY (`property_id`) REFERENCES `properties`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`buyer_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `idx_deals_prop` ON `deals` (`property_id`);--> statement-breakpoint
CREATE INDEX `idx_deals_buyer` ON `deals` (`buyer_id`);--> statement-breakpoint
CREATE INDEX `idx_deals_status` ON `deals` (`status`);--> statement-breakpoint
CREATE INDEX `idx_deals_deleted` ON `deals` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `developer_profiles` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`company_name` text NOT NULL,
	`contact_person` text,
	`office_address` text,
	`experience` text,
	`description` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `idx_dev_user_id` ON `developer_profiles` (`user_id`);--> statement-breakpoint
CREATE INDEX `idx_dev_deleted` ON `developer_profiles` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `developer_requirements` (
	`id` text PRIMARY KEY NOT NULL,
	`display_id` text NOT NULL,
	`developer_id` text NOT NULL,
	`company_name` text NOT NULL,
	`areas` text NOT NULL,
	`size_min` real,
	`size_max` real NOT NULL,
	`size_unit` text DEFAULT 'katha' NOT NULL,
	`size_min_sqft` real,
	`size_max_sqft` real NOT NULL,
	`road_width_min` real,
	`frontage_min` real,
	`land_type` text,
	`ratio` text,
	`owner_terms` text,
	`legal_needs` text,
	`status` text DEFAULT 'active' NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	FOREIGN KEY (`developer_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `developer_requirements_display_id_unique` ON `developer_requirements` (`display_id`);--> statement-breakpoint
CREATE INDEX `idx_dreq_developer` ON `developer_requirements` (`developer_id`);--> statement-breakpoint
CREATE INDEX `idx_dreq_status` ON `developer_requirements` (`status`);--> statement-breakpoint
CREATE INDEX `idx_dreq_size` ON `developer_requirements` (`size_max_sqft`);--> statement-breakpoint
CREATE INDEX `idx_dreq_deleted` ON `developer_requirements` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `match_jobs` (
	`id` text PRIMARY KEY NOT NULL,
	`type` text NOT NULL,
	`record_id` text NOT NULL,
	`status` text DEFAULT 'pending' NOT NULL,
	`attempts` integer DEFAULT 0 NOT NULL,
	`error_message` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer
);
--> statement-breakpoint
CREATE INDEX `idx_match_jobs_status` ON `match_jobs` (`status`);--> statement-breakpoint
CREATE INDEX `idx_match_jobs_record` ON `match_jobs` (`record_id`);--> statement-breakpoint
CREATE INDEX `idx_match_jobs_deleted` ON `match_jobs` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `matches` (
	`id` text PRIMARY KEY NOT NULL,
	`kind` text NOT NULL,
	`requirement_id` text NOT NULL,
	`property_id` text NOT NULL,
	`type` text NOT NULL,
	`score` integer DEFAULT 0 NOT NULL,
	`matched_json` text,
	`unmatched_json` text,
	`status` text DEFAULT 'new' NOT NULL,
	`review_note` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	FOREIGN KEY (`property_id`) REFERENCES `properties`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `idx_matches_kind_req_prop` ON `matches` (`kind`,`requirement_id`,`property_id`);--> statement-breakpoint
CREATE INDEX `idx_matches_prop` ON `matches` (`property_id`);--> statement-breakpoint
CREATE INDEX `idx_matches_status` ON `matches` (`status`);--> statement-breakpoint
CREATE INDEX `idx_matches_type` ON `matches` (`type`);--> statement-breakpoint
CREATE INDEX `idx_matches_deleted` ON `matches` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `notifications` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`event` text NOT NULL,
	`title` text NOT NULL,
	`body` text NOT NULL,
	`data` text,
	`read_at` integer,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `idx_notif_user` ON `notifications` (`user_id`);--> statement-breakpoint
CREATE INDEX `idx_notif_read` ON `notifications` (`read_at`);--> statement-breakpoint
CREATE INDEX `idx_notif_deleted` ON `notifications` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `offers` (
	`id` text PRIMARY KEY NOT NULL,
	`property_id` text NOT NULL,
	`buyer_id` text NOT NULL,
	`proposed_price` real NOT NULL,
	`counter_offer` real,
	`notes` text,
	`status` text DEFAULT 'submitted' NOT NULL,
	`offer_date` text NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	FOREIGN KEY (`property_id`) REFERENCES `properties`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`buyer_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `idx_offers_prop` ON `offers` (`property_id`);--> statement-breakpoint
CREATE INDEX `idx_offers_buyer` ON `offers` (`buyer_id`);--> statement-breakpoint
CREATE INDEX `idx_offers_status` ON `offers` (`status`);--> statement-breakpoint
CREATE INDEX `idx_offers_price` ON `offers` (`proposed_price`);--> statement-breakpoint
CREATE INDEX `idx_offers_deleted` ON `offers` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `pin_credentials` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`pin_hash` text NOT NULL,
	`pin_expires_at` integer NOT NULL,
	`failed_attempts` integer DEFAULT 0 NOT NULL,
	`locked_until` integer,
	`last_attempt_at` integer,
	`resend_count_today` integer DEFAULT 0 NOT NULL,
	`last_resend_at` integer,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `idx_pin_user_id` ON `pin_credentials` (`user_id`);--> statement-breakpoint
CREATE INDEX `idx_pin_deleted` ON `pin_credentials` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `properties` (
	`id` text PRIMARY KEY NOT NULL,
	`display_id` text NOT NULL,
	`owner_user_id` text NOT NULL,
	`submitted_by_user_id` text NOT NULL,
	`category_id` text NOT NULL,
	`category` text NOT NULL,
	`purpose` text DEFAULT 'sale' NOT NULL,
	`private_title` text,
	`auto_label` text,
	`division` text DEFAULT 'Chattogram' NOT NULL,
	`district` text DEFAULT 'Chattogram' NOT NULL,
	`upazila` text NOT NULL,
	`area` text NOT NULL,
	`area_id` text,
	`block` text,
	`road_no` text,
	`sector` text,
	`full_address` text,
	`size_value` real NOT NULL,
	`size_unit` text NOT NULL,
	`size_sqft` real NOT NULL,
	`asking_price` real NOT NULL,
	`price_type` text DEFAULT 'total' NOT NULL,
	`negotiable` integer DEFAULT 0 NOT NULL,
	`bottom_price` real,
	`description` text,
	`road_width` real,
	`facing` text,
	`corner` integer DEFAULT 0 NOT NULL,
	`condition` text,
	`utilities` text,
	`legal_status` text,
	`verification_status` text DEFAULT 'unverified' NOT NULL,
	`listing_agent_id` text,
	`source_company` text,
	`percentage_note` text,
	`category_details` text,
	`public_fields` text,
	`status` text DEFAULT 'draft' NOT NULL,
	`admin_feedback` text,
	`rejection_reason` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	FOREIGN KEY (`owner_user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`submitted_by_user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`category_id`) REFERENCES `categories`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`area_id`) REFERENCES `areas`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`listing_agent_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `properties_display_id_unique` ON `properties` (`display_id`);--> statement-breakpoint
CREATE INDEX `idx_prop_status` ON `properties` (`status`);--> statement-breakpoint
CREATE INDEX `idx_prop_category` ON `properties` (`category`);--> statement-breakpoint
CREATE INDEX `idx_prop_area` ON `properties` (`area`);--> statement-breakpoint
CREATE INDEX `idx_prop_owner` ON `properties` (`owner_user_id`);--> statement-breakpoint
CREATE INDEX `idx_prop_submitted` ON `properties` (`submitted_by_user_id`);--> statement-breakpoint
CREATE INDEX `idx_prop_price` ON `properties` (`asking_price`);--> statement-breakpoint
CREATE INDEX `idx_prop_size` ON `properties` (`size_sqft`);--> statement-breakpoint
CREATE INDEX `idx_prop_verification` ON `properties` (`verification_status`);--> statement-breakpoint
CREATE INDEX `idx_prop_deleted` ON `properties` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `property_documents` (
	`id` text PRIMARY KEY NOT NULL,
	`property_id` text NOT NULL,
	`r2_key` text NOT NULL,
	`type` text NOT NULL,
	`title` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	FOREIGN KEY (`property_id`) REFERENCES `properties`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `idx_pdoc_prop_id` ON `property_documents` (`property_id`);--> statement-breakpoint
CREATE INDEX `idx_pdoc_deleted` ON `property_documents` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `property_field_values` (
	`id` text PRIMARY KEY NOT NULL,
	`property_id` text NOT NULL,
	`field_name` text NOT NULL,
	`field_value` text NOT NULL,
	`field_type` text DEFAULT 'string' NOT NULL,
	`is_private` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	FOREIGN KEY (`property_id`) REFERENCES `properties`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `idx_pfv_prop_id` ON `property_field_values` (`property_id`);--> statement-breakpoint
CREATE INDEX `idx_pfv_field_name` ON `property_field_values` (`field_name`);--> statement-breakpoint
CREATE INDEX `idx_pfv_deleted` ON `property_field_values` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `property_images` (
	`id` text PRIMARY KEY NOT NULL,
	`property_id` text NOT NULL,
	`r2_key` text NOT NULL,
	`file_name` text,
	`mime_type` text,
	`size_bytes` integer,
	`is_cover` integer DEFAULT 0 NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	FOREIGN KEY (`property_id`) REFERENCES `properties`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `idx_pimg_prop_id` ON `property_images` (`property_id`);--> statement-breakpoint
CREATE INDEX `idx_pimg_deleted` ON `property_images` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `reports` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`type` text NOT NULL,
	`parameters` text,
	`generated_by_user_id` text,
	`download_url` text,
	`status` text DEFAULT 'ready' NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	FOREIGN KEY (`generated_by_user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `idx_reports_type` ON `reports` (`type`);--> statement-breakpoint
CREATE INDEX `idx_reports_status` ON `reports` (`status`);--> statement-breakpoint
CREATE INDEX `idx_reports_deleted` ON `reports` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `settings` (
	`id` text PRIMARY KEY NOT NULL,
	`key` text NOT NULL,
	`value` text NOT NULL,
	`description` text,
	`category` text DEFAULT 'general' NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer
);
--> statement-breakpoint
CREATE UNIQUE INDEX `settings_key_unique` ON `settings` (`key`);--> statement-breakpoint
CREATE INDEX `idx_settings_key` ON `settings` (`key`);--> statement-breakpoint
CREATE INDEX `idx_settings_deleted` ON `settings` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `sms_logs` (
	`id` text PRIMARY KEY NOT NULL,
	`recipient` text NOT NULL,
	`event` text NOT NULL,
	`message_masked` text NOT NULL,
	`status` text DEFAULT 'queued' NOT NULL,
	`failure_reason` text,
	`retry_count` integer DEFAULT 0 NOT NULL,
	`max_attempts` integer DEFAULT 3 NOT NULL,
	`next_retry_at` integer,
	`sent_at` integer,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer
);
--> statement-breakpoint
CREATE INDEX `idx_sms_recipient` ON `sms_logs` (`recipient`);--> statement-breakpoint
CREATE INDEX `idx_sms_status` ON `sms_logs` (`status`);--> statement-breakpoint
CREATE INDEX `idx_sms_next_retry` ON `sms_logs` (`next_retry_at`);--> statement-breakpoint
CREATE INDEX `idx_sms_deleted` ON `sms_logs` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `users` (
	`id` text PRIMARY KEY NOT NULL,
	`mobile` text NOT NULL,
	`name` text NOT NULL,
	`email` text,
	`role` text DEFAULT 'buyer' NOT NULL,
	`account_status` text DEFAULT 'pending' NOT NULL,
	`rejection_reason` text,
	`language` text DEFAULT 'bn' NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer
);
--> statement-breakpoint
CREATE UNIQUE INDEX `users_mobile_unique` ON `users` (`mobile`);--> statement-breakpoint
CREATE INDEX `idx_users_role` ON `users` (`role`);--> statement-breakpoint
CREATE INDEX `idx_users_status` ON `users` (`account_status`);--> statement-breakpoint
CREATE INDEX `idx_users_mobile` ON `users` (`mobile`);--> statement-breakpoint
CREATE INDEX `idx_users_deleted` ON `users` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `view_history` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`property_id` text NOT NULL,
	`viewed_at` integer NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`property_id`) REFERENCES `properties`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `idx_view_user` ON `view_history` (`user_id`);--> statement-breakpoint
CREATE INDEX `idx_view_prop` ON `view_history` (`property_id`);--> statement-breakpoint
CREATE INDEX `idx_view_deleted` ON `view_history` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `visit_status_history` (
	`id` text PRIMARY KEY NOT NULL,
	`visit_id` text NOT NULL,
	`old_status` text NOT NULL,
	`new_status` text NOT NULL,
	`changed_by_user_id` text,
	`note` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	FOREIGN KEY (`visit_id`) REFERENCES `visits`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`changed_by_user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `idx_vhist_visit_id` ON `visit_status_history` (`visit_id`);--> statement-breakpoint
CREATE INDEX `idx_vhist_deleted` ON `visit_status_history` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `visits` (
	`id` text PRIMARY KEY NOT NULL,
	`property_id` text NOT NULL,
	`buyer_id` text NOT NULL,
	`requirement_id` text,
	`preferred_date` text NOT NULL,
	`preferred_time` text NOT NULL,
	`assigned_user_id` text,
	`status` text DEFAULT 'requested' NOT NULL,
	`notes` text,
	`feedback` text,
	`cancel_reason` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	FOREIGN KEY (`property_id`) REFERENCES `properties`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`buyer_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`assigned_user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `idx_visits_prop` ON `visits` (`property_id`);--> statement-breakpoint
CREATE INDEX `idx_visits_buyer` ON `visits` (`buyer_id`);--> statement-breakpoint
CREATE INDEX `idx_visits_assigned` ON `visits` (`assigned_user_id`);--> statement-breakpoint
CREATE INDEX `idx_visits_status` ON `visits` (`status`);--> statement-breakpoint
CREATE INDEX `idx_visits_deleted` ON `visits` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `wishlist` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`property_id` text NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`property_id`) REFERENCES `properties`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `idx_wishlist_user` ON `wishlist` (`user_id`);--> statement-breakpoint
CREATE INDEX `idx_wishlist_prop` ON `wishlist` (`property_id`);--> statement-breakpoint
CREATE UNIQUE INDEX `idx_wishlist_user_prop_unique` ON `wishlist` (`user_id`,`property_id`);--> statement-breakpoint
CREATE INDEX `idx_wishlist_deleted` ON `wishlist` (`deleted_at`);