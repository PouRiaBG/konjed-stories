import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`users_sessions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`created_at\` text,
  	\`expires_at\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`users_sessions_order_idx\` ON \`users_sessions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`users_sessions_parent_id_idx\` ON \`users_sessions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`users\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`email\` text NOT NULL,
  	\`reset_password_token\` text,
  	\`reset_password_expiration\` text,
  	\`salt\` text,
  	\`hash\` text,
  	\`login_attempts\` numeric DEFAULT 0,
  	\`lock_until\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`users_updated_at_idx\` ON \`users\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`users_created_at_idx\` ON \`users\` (\`created_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`users_email_idx\` ON \`users\` (\`email\`);`)
  await db.run(sql`CREATE TABLE \`payload_kv\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`key\` text NOT NULL,
  	\`data\` text NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`payload_kv_key_idx\` ON \`payload_kv\` (\`key\`);`)
  await db.run(sql`CREATE TABLE \`payload_locked_documents\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`global_slug\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_global_slug_idx\` ON \`payload_locked_documents\` (\`global_slug\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_updated_at_idx\` ON \`payload_locked_documents\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_created_at_idx\` ON \`payload_locked_documents\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`payload_locked_documents_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_locked_documents\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_order_idx\` ON \`payload_locked_documents_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_parent_idx\` ON \`payload_locked_documents_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_path_idx\` ON \`payload_locked_documents_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_users_id_idx\` ON \`payload_locked_documents_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`payload_preferences\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`key\` text,
  	\`value\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_preferences_key_idx\` ON \`payload_preferences\` (\`key\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_updated_at_idx\` ON \`payload_preferences\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_created_at_idx\` ON \`payload_preferences\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`payload_preferences_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_preferences\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_order_idx\` ON \`payload_preferences_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_parent_idx\` ON \`payload_preferences_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_path_idx\` ON \`payload_preferences_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_users_id_idx\` ON \`payload_preferences_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`payload_migrations\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`batch\` numeric,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_migrations_updated_at_idx\` ON \`payload_migrations\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_migrations_created_at_idx\` ON \`payload_migrations\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`home_page_seo_keywords\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`keyword\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`home_page_seo_keywords_order_idx\` ON \`home_page_seo_keywords\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`home_page_seo_keywords_parent_id_idx\` ON \`home_page_seo_keywords\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_seo_keywords_locale_idx\` ON \`home_page_seo_keywords\` (\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`home_page_hero_quick_facts\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`value\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`home_page_hero_quick_facts_order_idx\` ON \`home_page_hero_quick_facts\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`home_page_hero_quick_facts_parent_id_idx\` ON \`home_page_hero_quick_facts\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_hero_quick_facts_locale_idx\` ON \`home_page_hero_quick_facts\` (\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`home_page_facts_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`fact\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`home_page_facts_items_order_idx\` ON \`home_page_facts_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`home_page_facts_items_parent_id_idx\` ON \`home_page_facts_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_facts_items_locale_idx\` ON \`home_page_facts_items\` (\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`home_page_gallery_images\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`src\` text NOT NULL,
  	\`alt\` text NOT NULL,
  	\`caption\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`home_page_gallery_images_order_idx\` ON \`home_page_gallery_images\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`home_page_gallery_images_parent_id_idx\` ON \`home_page_gallery_images\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_gallery_images_locale_idx\` ON \`home_page_gallery_images\` (\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`home_page_signature_moments\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`description\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`home_page_signature_moments_order_idx\` ON \`home_page_signature_moments\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`home_page_signature_moments_parent_id_idx\` ON \`home_page_signature_moments\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_signature_moments_locale_idx\` ON \`home_page_signature_moments\` (\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`home_page_story_faqs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`question\` text NOT NULL,
  	\`answer\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`home_page_story_faqs_order_idx\` ON \`home_page_story_faqs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`home_page_story_faqs_parent_id_idx\` ON \`home_page_story_faqs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_story_faqs_locale_idx\` ON \`home_page_story_faqs\` (\`_locale\`);`)
  await db.run(sql`CREATE TABLE \`home_page\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE TABLE \`home_page_locales\` (
  	\`navigation_home\` text NOT NULL,
  	\`navigation_about\` text NOT NULL,
  	\`navigation_gallery\` text NOT NULL,
  	\`navigation_faq\` text NOT NULL,
  	\`navigation_support\` text NOT NULL,
  	\`language_selector_label\` text NOT NULL,
  	\`language_selector_open_menu\` text NOT NULL,
  	\`language_selector_close_menu\` text NOT NULL,
  	\`footer_brand\` text NOT NULL,
  	\`footer_credit\` text NOT NULL,
  	\`seo_title\` text NOT NULL,
  	\`seo_description\` text NOT NULL,
  	\`hero_eyebrow\` text NOT NULL,
  	\`hero_title\` text NOT NULL,
  	\`hero_body\` text NOT NULL,
  	\`hero_subtitle\` text NOT NULL,
  	\`hero_image_alt\` text NOT NULL,
  	\`hero_about_cta\` text NOT NULL,
  	\`hero_gallery_cta\` text NOT NULL,
  	\`hero_note_eyebrow\` text NOT NULL,
  	\`hero_note_text\` text NOT NULL,
  	\`about_eyebrow\` text NOT NULL,
  	\`about_title\` text NOT NULL,
  	\`about_body\` text NOT NULL,
  	\`about_second_body\` text NOT NULL,
  	\`about_quote\` text NOT NULL,
  	\`about_image_alt\` text NOT NULL,
  	\`facts_title\` text NOT NULL,
  	\`gallery_eyebrow\` text NOT NULL,
  	\`gallery_title\` text NOT NULL,
  	\`gallery_previous\` text NOT NULL,
  	\`gallery_next\` text NOT NULL,
  	\`gallery_show\` text NOT NULL,
  	\`signature_eyebrow\` text NOT NULL,
  	\`signature_title\` text NOT NULL,
  	\`signature_body\` text NOT NULL,
  	\`story_eyebrow\` text NOT NULL,
  	\`story_title\` text NOT NULL,
  	\`story_body\` text NOT NULL,
  	\`story_seo_note\` text NOT NULL,
  	\`support_section_title\` text NOT NULL,
  	\`support_section_body\` text NOT NULL,
  	\`support_section_support_cta\` text NOT NULL,
  	\`support_section_gallery_cta\` text NOT NULL,
  	\`support_section_card_eyebrow\` text NOT NULL,
  	\`support_section_card_title\` text NOT NULL,
  	\`support_section_card_body\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`home_page_locales_locale_parent_id_unique\` ON \`home_page_locales\` (\`_locale\`,\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`support\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE TABLE \`support_locales\` (
  	\`seo_title\` text NOT NULL,
  	\`seo_description\` text NOT NULL,
  	\`hero_eyebrow\` text NOT NULL,
  	\`hero_title\` text NOT NULL,
  	\`hero_body\` text NOT NULL,
  	\`hero_warning\` text NOT NULL,
  	\`payment_heading\` text NOT NULL,
  	\`payment_token_label\` text NOT NULL,
  	\`payment_network_label\` text NOT NULL,
  	\`payment_address_label\` text NOT NULL,
  	\`payment_disabled_address\` text NOT NULL,
  	\`payment_copy_label\` text NOT NULL,
  	\`payment_copied_label\` text NOT NULL,
  	\`payment_back_home_label\` text NOT NULL,
  	\`payment_network_note\` text NOT NULL,
  	\`payment_note_suffix\` text NOT NULL,
  	\`payment_missing_address\` text NOT NULL,
  	\`contact_eyebrow\` text NOT NULL,
  	\`contact_title\` text NOT NULL,
  	\`contact_body\` text NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_locale\` text NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`support\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`support_locales_locale_parent_id_unique\` ON \`support_locales\` (\`_locale\`,\`_parent_id\`);`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`users_sessions\`;`)
  await db.run(sql`DROP TABLE \`users\`;`)
  await db.run(sql`DROP TABLE \`payload_kv\`;`)
  await db.run(sql`DROP TABLE \`payload_locked_documents\`;`)
  await db.run(sql`DROP TABLE \`payload_locked_documents_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_preferences\`;`)
  await db.run(sql`DROP TABLE \`payload_preferences_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_migrations\`;`)
  await db.run(sql`DROP TABLE \`home_page_seo_keywords\`;`)
  await db.run(sql`DROP TABLE \`home_page_hero_quick_facts\`;`)
  await db.run(sql`DROP TABLE \`home_page_facts_items\`;`)
  await db.run(sql`DROP TABLE \`home_page_gallery_images\`;`)
  await db.run(sql`DROP TABLE \`home_page_signature_moments\`;`)
  await db.run(sql`DROP TABLE \`home_page_story_faqs\`;`)
  await db.run(sql`DROP TABLE \`home_page\`;`)
  await db.run(sql`DROP TABLE \`home_page_locales\`;`)
  await db.run(sql`DROP TABLE \`support\`;`)
  await db.run(sql`DROP TABLE \`support_locales\`;`)
}
