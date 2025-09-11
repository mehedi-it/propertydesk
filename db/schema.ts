import { sqliteTable, text, integer, real, index, uniqueIndex } from "drizzle-orm/sqlite-core";

/* =========================================================================
 * 1. USERS & AUTHENTICATION
 * ========================================================================= */

export const users = sqliteTable(
  "users",
  {
    id: text("id").primaryKey(),
    mobile: text("mobile").notNull().unique(),
    name: text("name").notNull(),
    email: text("email"),
    role: text("role", { enum: ["buyer", "seller", "agent", "developer", "admin"] })
      .notNull()
      .default("buyer"),
    account_status: text("account_status", {
      enum: ["pending", "approved", "rejected", "suspended", "deactivated"],
    })
      .notNull()
      .default("pending"),
    rejection_reason: text("rejection_reason"),
    language: text("language", { enum: ["bn", "en"] }).notNull().default("bn"),
    is_demo: integer("is_demo").notNull().default(0),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
    updated_at: integer("updated_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    index("idx_users_role").on(table.role),
    index("idx_users_status").on(table.account_status),
    index("idx_users_mobile").on(table.mobile),
    index("idx_users_deleted").on(table.deleted_at),
    index("idx_users_is_demo").on(table.is_demo),
  ]
);

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;

export const pinCredentials = sqliteTable(
  "pin_credentials",
  {
    id: text("id").primaryKey(),
    user_id: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    pin_hash: text("pin_hash").notNull(),
    pin_expires_at: integer("pin_expires_at").notNull(),
    failed_attempts: integer("failed_attempts").notNull().default(0),
    locked_until: integer("locked_until"),
    last_attempt_at: integer("last_attempt_at"),
    resend_count_today: integer("resend_count_today").notNull().default(0),
    last_resend_at: integer("last_resend_at"),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
    updated_at: integer("updated_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    index("idx_pin_user_id").on(table.user_id),
    index("idx_pin_deleted").on(table.deleted_at),
  ]
);

export const sessions = sqliteTable(
  "sessions",
  {
    id: text("id").primaryKey(),
    user_id: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    token_hash: text("token_hash").notNull().unique(),
    expires_at: integer("expires_at").notNull(),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
  },
  (table) => [
    index("idx_sessions_user_id").on(table.user_id),
    uniqueIndex("idx_sessions_token_hash").on(table.token_hash),
    index("idx_sessions_expires_at").on(table.expires_at),
  ]
);

export type Session = typeof sessions.$inferSelect;
export type NewSession = typeof sessions.$inferInsert;

/* =========================================================================
 * 2. PROFILES & COMPANIES
 * ========================================================================= */

export const agentCompanies = sqliteTable(
  "agent_companies",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    code: text("code").notNull().unique(), // e.g. "epic", "bti", "cpdl", "other"
    license_no: text("license_no"),
    contact_person: text("contact_person"),
    phone: text("phone"),
    email: text("email"),
    address: text("address"),
    is_verified: integer("is_verified").notNull().default(1),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
    updated_at: integer("updated_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    index("idx_comp_code").on(table.code),
    index("idx_comp_deleted").on(table.deleted_at),
  ]
);

export const agentProfiles = sqliteTable(
  "agent_profiles",
  {
    id: text("id").primaryKey(),
    user_id: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    company_id: text("company_id").references(() => agentCompanies.id),
    company_name: text("company_name"),
    agent_license: text("agent_license"),
    experience_years: integer("experience_years"),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
    updated_at: integer("updated_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    index("idx_agent_user_id").on(table.user_id),
    index("idx_agent_company_id").on(table.company_id),
    index("idx_agent_deleted").on(table.deleted_at),
  ]
);

export const developerProfiles = sqliteTable(
  "developer_profiles",
  {
    id: text("id").primaryKey(),
    user_id: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    company_name: text("company_name").notNull(),
    contact_person: text("contact_person"),
    office_address: text("office_address"),
    experience: text("experience"),
    description: text("description"),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
    updated_at: integer("updated_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    index("idx_dev_user_id").on(table.user_id),
    index("idx_dev_deleted").on(table.deleted_at),
  ]
);

/* =========================================================================
 * 3. TAXONOMY: CATEGORIES & AREAS
 * ========================================================================= */

export const categories = sqliteTable(
  "categories",
  {
    id: text("id").primaryKey(), // slug: plot, commercial-plot, flat, etc.
    parent_id: text("parent_id"), // null = main category, non-null = sub-category
    name_en: text("name_en").notNull(),
    name_bn: text("name_bn").notNull(),
    description: text("description"),
    icon: text("icon").default("category"),
    sort_order: integer("sort_order").notNull().default(0),
    is_active: integer("is_active").notNull().default(1),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
    updated_at: integer("updated_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    index("idx_cat_parent").on(table.parent_id),
    index("idx_cat_is_active").on(table.is_active),
    index("idx_cat_deleted").on(table.deleted_at),
  ]
);

export const thanas = sqliteTable(
  "thanas",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    name_bn: text("name_bn").notNull().unique(),
    name_en: text("name_en").notNull(),
    sort_order: integer("sort_order").notNull().default(0),
    is_active: integer("is_active").notNull().default(1),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
  },
  (table) => [
    index("idx_thanas_active").on(table.is_active),
    index("idx_thanas_sort").on(table.sort_order),
  ]
);

export const locationAreas = sqliteTable(
  "location_areas",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    thana_id: integer("thana_id")
      .notNull()
      .references(() => thanas.id, { onDelete: "cascade" }),
    name_bn: text("name_bn").notNull(),
    name_en: text("name_en").notNull(),
    is_verified_duplicate: integer("is_verified_duplicate").notNull().default(0),
    is_active: integer("is_active").notNull().default(1),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
  },
  (table) => [
    index("idx_loc_areas_thana").on(table.thana_id),
    uniqueIndex("idx_loc_areas_thana_name_bn").on(table.thana_id, table.name_bn),
  ]
);

export const areas = sqliteTable(
  "areas",
  {
    id: text("id").primaryKey(), // slug: agrabad, gec-circle, etc.
    name_en: text("name_en").notNull(),
    name_bn: text("name_bn").notNull(),
    upazila: text("upazila").notNull(),
    district: text("district").notNull().default("Chattogram"),
    division: text("division").notNull().default("Chattogram"),
    is_active: integer("is_active").notNull().default(1),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
    updated_at: integer("updated_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    index("idx_area_upazila").on(table.upazila),
    index("idx_area_name_en").on(table.name_en),
    index("idx_area_is_active").on(table.is_active),
    index("idx_area_deleted").on(table.deleted_at),
  ]
);

/* =========================================================================
 * 4. PROPERTIES & MEDIA
 * ========================================================================= */

export const properties = sqliteTable(
  "properties",
  {
    id: text("id").primaryKey(),
    display_id: text("display_id").notNull().unique(), // e.g. "PROP-1024"
    owner_user_id: text("owner_user_id")
      .notNull()
      .references(() => users.id),
    submitted_by_user_id: text("submitted_by_user_id")
      .notNull()
      .references(() => users.id),
    category_id: text("category_id")
      .notNull()
      .references(() => categories.id),
    category: text("category").notNull(), // denormalized slug
    purpose: text("purpose", { enum: ["sale", "development"] })
      .notNull()
      .default("sale"),
    private_title: text("private_title"), // admin-only title
    auto_label: text("auto_label"), // public auto-generated label
    division: text("division").notNull().default("Chattogram"),
    district: text("district").notNull().default("Chattogram"),
    upazila: text("upazila").notNull(),
    area: text("area").notNull(),
    area_id: text("area_id").references(() => areas.id),
    thana_id: integer("thana_id"),
    location_area_id: integer("location_area_id"),
    block: text("block"), // private
    road_no: text("road_no"), // private
    sector: text("sector"), // private
    full_address: text("full_address"), // private
    size_value: real("size_value").notNull(),
    size_unit: text("size_unit", {
      enum: ["katha", "shatak", "bigha", "sqft", "sqm"],
    }).notNull(),
    size_sqft: real("size_sqft").notNull(),
    asking_price: real("asking_price").notNull(),
    price_type: text("price_type", { enum: ["total", "per_unit"] })
      .notNull()
      .default("total"),
    negotiable: integer("negotiable").notNull().default(0),
    bottom_price: real("bottom_price"), // private
    description: text("description"),
    road_width: real("road_width"),
    facing: text("facing"),
    corner: integer("corner").notNull().default(0),
    condition: text("condition"),
    utilities: text("utilities"),
    legal_status: text("legal_status"),
    verification_status: text("verification_status", {
      enum: ["unverified", "verified", "rejected"],
    })
      .notNull()
      .default("unverified"),
    listing_agent_id: text("listing_agent_id").references(() => users.id),
    source_company: text("source_company"),
    percentage_note: text("percentage_note"), // admin-only text e.g. "2%"
    category_details: text("category_details"), // JSON blob for specific forms
    public_fields: text("public_fields"), // JSON array of visible keys
    status: text("status", {
      enum: [
        "draft",
        "pending",
        "pending_review",
        "approved",
        "active",
        "correction_requested",
        "rejected",
        "sold",
        "inactive",
        "archived",
      ],
    })
      .notNull()
      .default("draft"),
    admin_feedback: text("admin_feedback"),
    rejection_reason: text("rejection_reason"),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
    updated_at: integer("updated_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    index("idx_prop_status").on(table.status),
    index("idx_prop_category").on(table.category),
    index("idx_prop_area").on(table.area),
    index("idx_prop_owner").on(table.owner_user_id),
    index("idx_prop_submitted").on(table.submitted_by_user_id),
    index("idx_prop_price").on(table.asking_price),
    index("idx_prop_size").on(table.size_sqft),
    index("idx_prop_verification").on(table.verification_status),
    index("idx_prop_deleted").on(table.deleted_at),
  ]
);

export const propertyFieldValues = sqliteTable(
  "property_field_values",
  {
    id: text("id").primaryKey(),
    property_id: text("property_id")
      .notNull()
      .references(() => properties.id, { onDelete: "cascade" }),
    field_name: text("field_name").notNull(),
    field_value: text("field_value").notNull(),
    field_type: text("field_type").notNull().default("string"),
    is_private: integer("is_private").notNull().default(0),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
    updated_at: integer("updated_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    index("idx_pfv_prop_id").on(table.property_id),
    index("idx_pfv_field_name").on(table.field_name),
    index("idx_pfv_deleted").on(table.deleted_at),
  ]
);

export const propertyImages = sqliteTable(
  "property_images",
  {
    id: text("id").primaryKey(),
    property_id: text("property_id")
      .notNull()
      .references(() => properties.id, { onDelete: "cascade" }),
    r2_key: text("r2_key").notNull(),
    file_name: text("file_name"),
    mime_type: text("mime_type"),
    size_bytes: integer("size_bytes"),
    is_cover: integer("is_cover").notNull().default(0),
    sort_order: integer("sort_order").notNull().default(0),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
    updated_at: integer("updated_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    index("idx_pimg_prop_id").on(table.property_id),
    index("idx_pimg_deleted").on(table.deleted_at),
  ]
);

export const propertyDocuments = sqliteTable(
  "property_documents",
  {
    id: text("id").primaryKey(),
    property_id: text("property_id")
      .notNull()
      .references(() => properties.id, { onDelete: "cascade" }),
    r2_key: text("r2_key").notNull(),
    type: text("type").notNull(), // khatian, deed, mutation, porcha, other
    title: text("title"),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
    updated_at: integer("updated_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    index("idx_pdoc_prop_id").on(table.property_id),
    index("idx_pdoc_deleted").on(table.deleted_at),
  ]
);

/* =========================================================================
 * 5. REQUIREMENTS (BUYER & DEVELOPER)
 * ========================================================================= */

export const buyerRequirements = sqliteTable(
  "buyer_requirements",
  {
    id: text("id").primaryKey(),
    display_id: text("display_id").notNull().unique(), // e.g. "REQ-B-501"
    buyer_id: text("buyer_id")
      .notNull()
      .references(() => users.id),
    category: text("category").notNull(),
    category_id: text("category_id").references(() => categories.id),
    areas: text("areas").notNull(), // JSON array
    budget_mode: text("budget_mode", { enum: ["total", "range"] })
      .notNull()
      .default("total"),
    budget_min: real("budget_min"),
    budget_max: real("budget_max").notNull(),
    size_mode: text("size_mode", { enum: ["exact", "range"] })
      .notNull()
      .default("range"),
    size_min: real("size_min"),
    size_max: real("size_max").notNull(),
    size_unit: text("size_unit").notNull().default("katha"),
    size_min_sqft: real("size_min_sqft"),
    size_max_sqft: real("size_max_sqft").notNull(),
    road_width_min: real("road_width_min"),
    features: text("features"),
    timeline: text("timeline"),
    comments: text("comments"), // private
    status: text("status", {
      enum: [
        "pending_review",
        "pending",
        "approved",
        "active",
        "rejected",
        "fulfilled",
        "paused",
        "cancelled",
      ],
    })
      .notNull()
      .default("pending_review"),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
    updated_at: integer("updated_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    index("idx_breq_buyer").on(table.buyer_id),
    index("idx_breq_category").on(table.category),
    index("idx_breq_status").on(table.status),
    index("idx_breq_budget").on(table.budget_max),
    index("idx_breq_size").on(table.size_max_sqft),
    index("idx_breq_deleted").on(table.deleted_at),
  ]
);

export const developerRequirements = sqliteTable(
  "developer_requirements",
  {
    id: text("id").primaryKey(),
    display_id: text("display_id").notNull().unique(), // e.g. "REQ-D-201"
    developer_id: text("developer_id")
      .notNull()
      .references(() => users.id),
    company_name: text("company_name").notNull(),
    areas: text("areas").notNull(), // JSON array
    size_min: real("size_min"),
    size_max: real("size_max").notNull(),
    size_unit: text("size_unit").notNull().default("katha"),
    size_min_sqft: real("size_min_sqft"),
    size_max_sqft: real("size_max_sqft").notNull(),
    road_width_min: real("road_width_min"),
    frontage_min: real("frontage_min"),
    land_type: text("land_type"),
    ratio: text("ratio"), // e.g. "50:50"
    owner_terms: text("owner_terms"),
    legal_needs: text("legal_needs"),
    status: text("status", {
      enum: [
        "pending_review",
        "pending",
        "approved",
        "active",
        "rejected",
        "fulfilled",
        "paused",
        "cancelled",
      ],
    })
      .notNull()
      .default("pending_review"),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
    updated_at: integer("updated_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    index("idx_dreq_developer").on(table.developer_id),
    index("idx_dreq_status").on(table.status),
    index("idx_dreq_size").on(table.size_max_sqft),
    index("idx_dreq_deleted").on(table.deleted_at),
  ]
);

/* =========================================================================
 * 6. WISHLIST & VIEW HISTORY
 * ========================================================================= */

export const wishlist = sqliteTable(
  "wishlist",
  {
    id: text("id").primaryKey(),
    user_id: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    property_id: text("property_id")
      .notNull()
      .references(() => properties.id, { onDelete: "cascade" }),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
    updated_at: integer("updated_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    index("idx_wishlist_user").on(table.user_id),
    index("idx_wishlist_prop").on(table.property_id),
    uniqueIndex("idx_wishlist_user_prop_unique").on(table.user_id, table.property_id),
    index("idx_wishlist_deleted").on(table.deleted_at),
  ]
);

export const viewHistory = sqliteTable(
  "view_history",
  {
    id: text("id").primaryKey(),
    user_id: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    property_id: text("property_id")
      .notNull()
      .references(() => properties.id, { onDelete: "cascade" }),
    viewed_at: integer("viewed_at").notNull().$defaultFn(() => Date.now()),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
    updated_at: integer("updated_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    index("idx_view_user").on(table.user_id),
    index("idx_view_prop").on(table.property_id),
    index("idx_view_deleted").on(table.deleted_at),
  ]
);

/* =========================================================================
 * 7. MATCHING ENGINE
 * ========================================================================= */

export const matches = sqliteTable(
  "matches",
  {
    id: text("id").primaryKey(),
    kind: text("kind", { enum: ["buyer_property", "developer_land"] }).notNull(),
    requirement_id: text("requirement_id").notNull(),
    property_id: text("property_id")
      .notNull()
      .references(() => properties.id, { onDelete: "cascade" }),
    type: text("type", { enum: ["exact", "partial"] }).notNull(),
    score: integer("score").notNull().default(0),
    matched_json: text("matched_json"),
    unmatched_json: text("unmatched_json"),
    status: text("status", {
      enum: ["new", "reviewed", "approved", "rejected", "notified", "dismissed"],
    })
      .notNull()
      .default("new"),
    review_note: text("review_note"),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
    updated_at: integer("updated_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    uniqueIndex("idx_matches_kind_req_prop").on(
      table.kind,
      table.requirement_id,
      table.property_id
    ),
    index("idx_matches_prop").on(table.property_id),
    index("idx_matches_status").on(table.status),
    index("idx_matches_type").on(table.type),
    index("idx_matches_deleted").on(table.deleted_at),
  ]
);

export const matchJobs = sqliteTable(
  "match_jobs",
  {
    id: text("id").primaryKey(),
    type: text("type", { enum: ["property", "requirement"] }).notNull(),
    record_id: text("record_id").notNull(),
    status: text("status", { enum: ["pending", "processing", "done", "failed"] })
      .notNull()
      .default("pending"),
    attempts: integer("attempts").notNull().default(0),
    error_message: text("error_message"),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
    updated_at: integer("updated_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    index("idx_match_jobs_status").on(table.status),
    index("idx_match_jobs_record").on(table.record_id),
    index("idx_match_jobs_deleted").on(table.deleted_at),
  ]
);

/* =========================================================================
 * 8. SITE VISITS
 * ========================================================================= */

export const visits = sqliteTable(
  "visits",
  {
    id: text("id").primaryKey(),
    property_id: text("property_id")
      .notNull()
      .references(() => properties.id),
    buyer_id: text("buyer_id")
      .notNull()
      .references(() => users.id),
    requirement_id: text("requirement_id"),
    preferred_date: text("preferred_date").notNull(),
    preferred_time: text("preferred_time").notNull(),
    assigned_user_id: text("assigned_user_id").references(() => users.id),
    status: text("status", {
      enum: ["requested", "confirmed", "completed", "rescheduled", "cancelled", "no_show"],
    })
      .notNull()
      .default("requested"),
    notes: text("notes"),
    feedback: text("feedback"),
    cancel_reason: text("cancel_reason"),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
    updated_at: integer("updated_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    index("idx_visits_prop").on(table.property_id),
    index("idx_visits_buyer").on(table.buyer_id),
    index("idx_visits_assigned").on(table.assigned_user_id),
    index("idx_visits_status").on(table.status),
    index("idx_visits_deleted").on(table.deleted_at),
  ]
);

export const visitStatusHistory = sqliteTable(
  "visit_status_history",
  {
    id: text("id").primaryKey(),
    visit_id: text("visit_id")
      .notNull()
      .references(() => visits.id, { onDelete: "cascade" }),
    old_status: text("old_status").notNull(),
    new_status: text("new_status").notNull(),
    changed_by_user_id: text("changed_by_user_id").references(() => users.id),
    note: text("note"),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
    updated_at: integer("updated_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    index("idx_vhist_visit_id").on(table.visit_id),
    index("idx_vhist_deleted").on(table.deleted_at),
  ]
);

/* =========================================================================
 * 9. OFFERS & DEALS (APPEND-ONLY OFFERS, PROGRESSIVE DEALS)
 * ========================================================================= */

export const offers = sqliteTable(
  "offers",
  {
    id: text("id").primaryKey(),
    property_id: text("property_id")
      .notNull()
      .references(() => properties.id),
    buyer_id: text("buyer_id")
      .notNull()
      .references(() => users.id),
    proposed_price: real("proposed_price").notNull(),
    counter_offer: real("counter_offer"),
    notes: text("notes"),
    status: text("status", {
      enum: ["submitted", "under_review", "countered", "accepted", "rejected"],
    })
      .notNull()
      .default("submitted"),
    offer_date: text("offer_date").notNull(),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
    updated_at: integer("updated_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    index("idx_offers_prop").on(table.property_id),
    index("idx_offers_buyer").on(table.buyer_id),
    index("idx_offers_status").on(table.status),
    index("idx_offers_price").on(table.proposed_price),
    index("idx_offers_deleted").on(table.deleted_at),
  ]
);

export const deals = sqliteTable(
  "deals",
  {
    id: text("id").primaryKey(),
    property_id: text("property_id")
      .notNull()
      .references(() => properties.id),
    buyer_id: text("buyer_id")
      .notNull()
      .references(() => users.id),
    status: text("status", {
      enum: [
        "pending",
        "negotiation",
        "booking_pending",
        "closed_won",
        "closed_lost",
        "cancelled",
        "in_progress",
        "document_verification",
        "agreement_drafting",
        "closing_pending",
        "completed",
      ],
    })
      .notNull()
      .default("pending"),
    final_price: real("final_price"), // private
    closing_date: text("closing_date"),
    notes: text("notes"),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
    updated_at: integer("updated_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    index("idx_deals_prop").on(table.property_id),
    index("idx_deals_buyer").on(table.buyer_id),
    index("idx_deals_status").on(table.status),
    index("idx_deals_deleted").on(table.deleted_at),
  ]
);

export const dealStatusHistory = sqliteTable(
  "deal_status_history",
  {
    id: text("id").primaryKey(),
    deal_id: text("deal_id")
      .notNull()
      .references(() => deals.id, { onDelete: "cascade" }),
    old_status: text("old_status").notNull(),
    new_status: text("new_status").notNull(),
    changed_by_user_id: text("changed_by_user_id").references(() => users.id),
    notes: text("notes"),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
    updated_at: integer("updated_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    index("idx_dhist_deal_id").on(table.deal_id),
    index("idx_dhist_deleted").on(table.deleted_at),
  ]
);

/* =========================================================================
 * 10. NOTIFICATIONS & SMS OUTBOX / LOGS
 * ========================================================================= */

export const notifications = sqliteTable(
  "notifications",
  {
    id: text("id").primaryKey(),
    user_id: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    event: text("event").notNull(),
    title: text("title").notNull(),
    body: text("body").notNull(),
    data: text("data"), // JSON metadata
    read_at: integer("read_at"),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
    updated_at: integer("updated_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    index("idx_notif_user").on(table.user_id),
    index("idx_notif_read").on(table.read_at),
    index("idx_notif_deleted").on(table.deleted_at),
  ]
);

export const smsLogs = sqliteTable(
  "sms_logs",
  {
    id: text("id").primaryKey(),
    recipient: text("recipient").notNull(),
    event: text("event").notNull(),
    message_masked: text("message_masked").notNull(), // PIN masked
    status: text("status", { enum: ["queued", "sent", "failed"] })
      .notNull()
      .default("queued"),
    failure_reason: text("failure_reason"),
    retry_count: integer("retry_count").notNull().default(0),
    max_attempts: integer("max_attempts").notNull().default(3),
    next_retry_at: integer("next_retry_at"),
    sent_at: integer("sent_at"),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
    updated_at: integer("updated_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    index("idx_sms_recipient").on(table.recipient),
    index("idx_sms_status").on(table.status),
    index("idx_sms_next_retry").on(table.next_retry_at),
    index("idx_sms_deleted").on(table.deleted_at),
  ]
);

/* =========================================================================
 * 11. AUDIT LOGS, SETTINGS & REPORTS
 * ========================================================================= */

export const auditLogs = sqliteTable(
  "audit_logs",
  {
    id: text("id").primaryKey(),
    user_id: text("user_id").references(() => users.id),
    action: text("action").notNull(),
    record_type: text("record_type").notNull(),
    record_id: text("record_id").notNull(),
    previous_value: text("previous_value"), // JSON
    updated_value: text("updated_value"), // JSON
    ip_address: text("ip_address"),
    user_agent: text("user_agent"),
    reason: text("reason"),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
    updated_at: integer("updated_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    index("idx_audit_user").on(table.user_id),
    index("idx_audit_record").on(table.record_type, table.record_id),
    index("idx_audit_created").on(table.created_at),
    index("idx_audit_deleted").on(table.deleted_at),
  ]
);

export const settings = sqliteTable(
  "settings",
  {
    id: text("id").primaryKey(),
    key: text("key").notNull().unique(),
    value: text("value").notNull(),
    description: text("description"),
    category: text("category").notNull().default("general"),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
    updated_at: integer("updated_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    index("idx_settings_key").on(table.key),
    index("idx_settings_deleted").on(table.deleted_at),
  ]
);

export const reports = sqliteTable(
  "reports",
  {
    id: text("id").primaryKey(),
    title: text("title").notNull(),
    type: text("type", { enum: ["properties", "users", "deals", "sms", "audit"] })
      .notNull(),
    parameters: text("parameters"), // JSON
    generated_by_user_id: text("generated_by_user_id").references(() => users.id),
    download_url: text("download_url"),
    status: text("status", { enum: ["ready", "processing", "failed"] })
      .notNull()
      .default("ready"),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
    updated_at: integer("updated_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    index("idx_reports_type").on(table.type),
    index("idx_reports_status").on(table.status),
    index("idx_reports_deleted").on(table.deleted_at),
  ]
);

export const contactMessages = sqliteTable(
  "contact_messages",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    mobile: text("mobile").notNull(),
    email: text("email"),
    subject: text("subject"),
    message: text("message").notNull(),
    ip_address: text("ip_address"),
    status: text("status", { enum: ["new", "read", "replied"] })
      .notNull()
      .default("new"),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
    updated_at: integer("updated_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    index("idx_contact_status").on(table.status),
    index("idx_contact_ip").on(table.ip_address),
    index("idx_contact_created").on(table.created_at),
    index("idx_contact_deleted").on(table.deleted_at),
  ]
);

export type ContactMessage = typeof contactMessages.$inferSelect;

/* =========================================================================
 * 12. SITE CONTENT (DYNAMIC CMS)
 * ========================================================================= */

export const siteContent = sqliteTable(
  "site_content",
  {
    key: text("key").notNull(),
    lang: text("lang").notNull().default("bn"),
    value: text("value").notNull(),
    updated_by: text("updated_by").references(() => users.id),
    updated_at: integer("updated_at").notNull().$defaultFn(() => Date.now()),
  },
  (table) => [
    uniqueIndex("idx_site_content_key_lang").on(table.key, table.lang),
    index("idx_site_content_key").on(table.key),
  ]
);

export type SiteContent = typeof siteContent.$inferSelect;
export type NewSiteContent = typeof siteContent.$inferInsert;

/* =========================================================================
 * 13. CENTRALIZED MEDIA LIBRARY
 * ========================================================================= */

export const mediaLibrary = sqliteTable(
  "media_library",
  {
    id: text("id").primaryKey(),
    public_id: text("public_id").notNull(),
    url: text("url").notNull(),
    filename: text("filename").notNull(),
    file_size: integer("file_size").notNull().default(0),
    mime_type: text("mime_type").notNull().default("image/jpeg"),
    folder: text("folder").notNull().default("propertydesk/uploads"),
    uploaded_by: text("uploaded_by")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    role: text("role", { enum: ["buyer", "seller", "agent", "developer", "admin"] }).notNull(),
    uploaded_at: integer("uploaded_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    index("idx_media_uploaded_by").on(table.uploaded_by),
    index("idx_media_public_id").on(table.public_id),
    index("idx_media_uploaded_at").on(table.uploaded_at),
    index("idx_media_deleted").on(table.deleted_at),
  ]
);

export type MediaLibraryItem = typeof mediaLibrary.$inferSelect;
export type NewMediaLibraryItem = typeof mediaLibrary.$inferInsert;

/* =========================================================================
 * 14. DUAL AGENT SYSTEM & CONTACT-STYLE FOLLOW-UP CRM
 * ========================================================================= */

export const partnerCompanies = sqliteTable(
  "partner_companies",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    address: text("address"),
    area: text("area"),
    phone: text("phone"),
    website: text("website"),
    notes: text("notes"),
    is_active: integer("is_active").notNull().default(1),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
    updated_at: integer("updated_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    index("idx_pcomp_active").on(table.is_active),
    index("idx_pcomp_deleted").on(table.deleted_at),
  ]
);

export const partnerContacts = sqliteTable(
  "partner_contacts",
  {
    id: text("id").primaryKey(),
    company_id: text("company_id")
      .notNull()
      .references(() => partnerCompanies.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    designation: text("designation"),
    mobile: text("mobile").notNull(),
    whatsapp: text("whatsapp"),
    email: text("email"),
    notes: text("notes"),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
    updated_at: integer("updated_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    index("idx_pcon_company").on(table.company_id),
    index("idx_pcon_deleted").on(table.deleted_at),
  ]
);

export const partnerProjects = sqliteTable(
  "partner_projects",
  {
    id: text("id").primaryKey(),
    company_id: text("company_id")
      .notNull()
      .references(() => partnerCompanies.id, { onDelete: "cascade" }),
    contact_id: text("contact_id").references(() => partnerContacts.id, {
      onDelete: "set null",
    }),
    name: text("name").notNull(),
    location: text("location"),
    category: text("category"),
    price_terms: text("price_terms"),
    commission_terms: text("commission_terms"),
    status: text("status", { enum: ["active", "upcoming", "closed"] })
      .notNull()
      .default("active"),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
    updated_at: integer("updated_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    index("idx_pproj_company").on(table.company_id),
    index("idx_pproj_contact").on(table.contact_id),
    index("idx_pproj_deleted").on(table.deleted_at),
  ]
);

export const subAgents = sqliteTable(
  "sub_agents",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    mobile: text("mobile").notNull(),
    whatsapp: text("whatsapp"),
    working_area: text("working_area"),
    specialty: text("specialty"),
    assigned_leads: text("assigned_leads"),
    commission_notes: text("commission_notes"),
    is_active: integer("is_active").notNull().default(1),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
    updated_at: integer("updated_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    index("idx_subagent_active").on(table.is_active),
    index("idx_subagent_deleted").on(table.deleted_at),
  ]
);

export const agentFollowUps = sqliteTable(
  "agent_follow_ups",
  {
    id: text("id").primaryKey(),
    target_type: text("target_type", {
      enum: ["partner_contact", "sub_agent"],
    }).notNull(),
    target_id: text("target_id").notNull(),
    company_id: text("company_id"),
    note: text("note").notNull(),
    priority_status: text("priority_status", {
      enum: ["follow_up_today", "upcoming", "interested", "closed"],
    })
      .notNull()
      .default("upcoming"),
    next_follow_up_at: integer("next_follow_up_at"),
    created_by: text("created_by").references(() => users.id),
    created_at: integer("created_at").notNull().$defaultFn(() => Date.now()),
    deleted_at: integer("deleted_at"),
  },
  (table) => [
    index("idx_afup_target").on(table.target_type, table.target_id),
    index("idx_afup_next").on(table.next_follow_up_at),
    index("idx_afup_deleted").on(table.deleted_at),
  ]
);




