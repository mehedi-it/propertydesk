import { eq, and, isNull, inArray, sql, or, lte, gte } from "drizzle-orm";
import { getDb } from "@/lib/db";
import {
  properties,
  buyerRequirements,
  developerRequirements,
  matches,
  matchJobs,
  settings,
  users,
} from "@/db/schema";

export interface Tolerances {
  price_tolerance_pct: number;
  size_tolerance_pct: number;
}

/**
 * Fetch tolerances from the settings table (defaults to 50% and 20%)
 */
export async function getTolerances(db: any): Promise<Tolerances> {
  let priceTol = 50;
  let sizeTol = 20;

  try {
    const rows = await db
      .select({ key: settings.key, value: settings.value })
      .from(settings)
      .where(inArray(settings.key, ["price_tolerance_pct", "size_tolerance_pct"]))
      .all();

    for (const r of rows) {
      if (r.key === "price_tolerance_pct") {
        const val = parseFloat(r.value);
        if (!isNaN(val)) priceTol = val;
      } else if (r.key === "size_tolerance_pct") {
        const val = parseFloat(r.value);
        if (!isNaN(val)) sizeTol = val;
      }
    }
  } catch (err) {
    console.error("Error fetching matching tolerances, using defaults:", err);
  }

  return {
    price_tolerance_pct: priceTol,
    size_tolerance_pct: sizeTol,
  };
}

/**
 * Compute Match Score (0 - 100) and criteria for Buyer Requirement <-> Property
 * Weights: Location 30, Price 30, Size 25, Features 15
 */
export function scoreBuyerMatch(
  req: {
    category: string;
    areas: string[];
    budget_min?: number | null;
    budget_max: number;
    size_min_sqft?: number | null;
    size_max_sqft: number;
    road_width_min?: number | null;
  },
  prop: {
    category: string;
    area: string;
    upazila?: string | null;
    district?: string | null;
    asking_price: number;
    size_sqft: number;
    road_width?: number | null;
  }
) {
  const matched: string[] = [];
  const unmatched: string[] = [];

  // Category
  const categoryMatch = req.category.toLowerCase() === prop.category.toLowerCase();
  if (categoryMatch) {
    matched.push("ক্যাটাগরি মিল (Category Match)");
  } else {
    unmatched.push("ক্যাটাগরি অমিল (Category Mismatch)");
  }

  // Location (Weight: 30)
  let locScore = 0;
  const areaMatches = req.areas.length === 0 || req.areas.some(
    (a) => a.toLowerCase().trim() === prop.area.toLowerCase().trim()
  );
  if (areaMatches) {
    locScore = 30;
    matched.push(`পছন্দের এলাকা মিল (${prop.area})`);
  } else if (prop.upazila) {
    locScore = 18;
    unmatched.push(`নিকটবর্তী থানা/উপজেলা (${prop.upazila})`);
  } else {
    locScore = 10;
    unmatched.push("সাধারণ জেলা মিল");
  }

  // Price (Weight: 30)
  let priceScore = 0;
  const minBudget = req.budget_min || 0;
  const maxBudget = req.budget_max;
  const insideBudget =
    prop.asking_price <= maxBudget && (minBudget === 0 || prop.asking_price >= minBudget);

  if (insideBudget) {
    priceScore = 30;
    matched.push("বাজেটের ভেতর (Inside Budget Range)");
  } else {
    // Within tolerance penalty
    const diff = Math.abs(prop.asking_price - maxBudget);
    const ratio = diff / maxBudget;
    priceScore = Math.max(10, Math.round(30 - ratio * 25));
    unmatched.push("বাজেট সহনশীলতার ভেতরে (Within Budget Tolerance)");
  }

  // Size (Weight: 25)
  let sizeScore = 0;
  const minSize = req.size_min_sqft || 0;
  const maxSize = req.size_max_sqft;
  const insideSize =
    prop.size_sqft <= maxSize && (minSize === 0 || prop.size_sqft >= minSize);

  if (insideSize) {
    sizeScore = 25;
    matched.push("আকার সীমার ভেতর (Inside Size Range)");
  } else {
    const diff = Math.abs(prop.size_sqft - maxSize);
    const ratio = diff / maxSize;
    sizeScore = Math.max(10, Math.round(25 - ratio * 20));
    unmatched.push("আকার সহনশীলতার ভেতরে (Within Size Tolerance)");
  }

  // Features (Weight: 15)
  let featScore = 5; // Base features points
  if (req.road_width_min && req.road_width_min > 0) {
    if (prop.road_width && prop.road_width >= req.road_width_min) {
      featScore = 15;
      matched.push(`রাস্তার প্রশস্ততা যথেষ্ট (${prop.road_width} ফুট)`);
    } else {
      featScore = 5;
      unmatched.push(
        `রাস্তার প্রশস্ততা চাহিদার চেয়ে কম (${prop.road_width || 0} ফুট < ${req.road_width_min} ফুট)`
      );
    }
  } else {
    featScore = 15;
    matched.push("রাস্তার প্রশস্ততার শর্ত পূরণ");
  }

  const isExact = categoryMatch && areaMatches && insideBudget && insideSize;
  const totalScore = Math.min(100, Math.max(0, locScore + priceScore + sizeScore + featScore));

  return {
    type: isExact ? ("exact" as const) : ("partial" as const),
    score: totalScore,
    matched_json: JSON.stringify(matched),
    unmatched_json: JSON.stringify(unmatched),
  };
}

/**
 * Score Developer Land Match (0 - 100)
 */
export function scoreDeveloperMatch(
  req: {
    areas: string[];
    size_min_sqft?: number | null;
    size_max_sqft: number;
    road_width_min?: number | null;
  },
  prop: {
    area: string;
    upazila?: string | null;
    size_sqft: number;
    road_width?: number | null;
  }
) {
  const matched: string[] = [];
  const unmatched: string[] = [];

  // Location (Weight: 35)
  let locScore = 0;
  const areaMatches = req.areas.length === 0 || req.areas.some(
    (a) => a.toLowerCase().trim() === prop.area.toLowerCase().trim()
  );
  if (areaMatches) {
    locScore = 35;
    matched.push(`উন্নয়ন এলাকা মিল (${prop.area})`);
  } else {
    locScore = 20;
    unmatched.push(`নিকটবর্তী ক্লাস্টার (${prop.upazila || "Chattogram"})`);
  }

  // Size (Weight: 35)
  let sizeScore = 0;
  const minSize = req.size_min_sqft || 0;
  const maxSize = req.size_max_sqft;
  const insideSize =
    prop.size_sqft <= maxSize && (minSize === 0 || prop.size_sqft >= minSize);

  if (insideSize) {
    sizeScore = 35;
    matched.push("জমির আকার শতভাগ মানানসই");
  } else {
    const diff = Math.abs(prop.size_sqft - maxSize);
    const ratio = diff / maxSize;
    sizeScore = Math.max(15, Math.round(35 - ratio * 30));
    unmatched.push("আকার সহনশীল সীমার ভেতর");
  }

  // Road & Accessibility (Weight: 30)
  let roadScore = 15;
  if (req.road_width_min && req.road_width_min > 0) {
    if (prop.road_width && prop.road_width >= req.road_width_min) {
      roadScore = 30;
      matched.push(`উন্নয়ন উপযোগী প্রবেশ পথ (${prop.road_width} ফুট)`);
    } else {
      roadScore = 10;
      unmatched.push(
        `প্রবেশ পথ অপ্রতুল (${prop.road_width || 0} ফুট < ${req.road_width_min} ফুট)`
      );
    }
  } else {
    roadScore = 30;
    matched.push("প্রবেশ পথ উপযুক্ত");
  }

  const isExact = areaMatches && insideSize && roadScore === 30;
  const totalScore = Math.min(100, Math.max(0, locScore + sizeScore + roadScore));

  return {
    type: isExact ? ("exact" as const) : ("partial" as const),
    score: totalScore,
    matched_json: JSON.stringify(matched),
    unmatched_json: JSON.stringify(unmatched),
  };
}

/**
 * Match one Buyer Requirement against active properties using SQL filters
 */
export async function matchBuyerRequirement(requirementId: string, db: any): Promise<number> {
  const req = await db
    .select()
    .from(buyerRequirements)
    .where(
      and(
        eq(buyerRequirements.id, requirementId),
        inArray(buyerRequirements.status, ["active", "approved"]),
        isNull(buyerRequirements.deleted_at)
      )
    )
    .get();

  if (!req) return 0;

  const tolerances = await getTolerances(db);
  const priceTol = tolerances.price_tolerance_pct / 100;
  const sizeTol = tolerances.size_tolerance_pct / 100;

  let preferredAreas: string[] = [];
  try {
    preferredAreas = JSON.parse(req.areas || "[]");
  } catch {
    preferredAreas = [];
  }

  const minBudget = req.budget_min || 0;
  const maxBudget = req.budget_max;
  const effectiveMinPrice = minBudget > 0 ? minBudget * (1 - priceTol) : 0;
  const effectiveMaxPrice = maxBudget * (1 + priceTol);

  const minSizeSqft = req.size_min_sqft || 0;
  const maxSizeSqft = req.size_max_sqft;
  const effectiveMinSize = minSizeSqft > 0 ? minSizeSqft * (1 - sizeTol) : 0;
  const effectiveMaxSize = maxSizeSqft * (1 + sizeTol);

  // Pure indexed SQL filter query: Free-tier safe (CPU < 10ms)
  const candidateProps = await db
    .select()
    .from(properties)
    .where(
      and(
        inArray(properties.status, ["active", "approved"]),
        isNull(properties.deleted_at),
        eq(properties.category, req.category),
        lte(properties.asking_price, effectiveMaxPrice),
        gte(properties.asking_price, effectiveMinPrice),
        lte(properties.size_sqft, effectiveMaxSize),
        gte(properties.size_sqft, effectiveMinSize)
      )
    )
    .all();

  const now = Date.now();
  let matchCount = 0;

  for (const prop of candidateProps) {
    const scored = scoreBuyerMatch(
      {
        category: req.category,
        areas: preferredAreas,
        budget_min: req.budget_min,
        budget_max: req.budget_max,
        size_min_sqft: req.size_min_sqft,
        size_max_sqft: req.size_max_sqft,
        road_width_min: req.road_width_min,
      },
      prop
    );

    // Upsert into matches table
    const existing = await db
      .select({ id: matches.id, status: matches.status })
      .from(matches)
      .where(
        and(
          eq(matches.kind, "buyer_property"),
          eq(matches.requirement_id, req.id),
          eq(matches.property_id, prop.id)
        )
      )
      .get();

    if (existing) {
      await db
        .update(matches)
        .set({
          type: scored.type,
          score: scored.score,
          matched_json: scored.matched_json,
          unmatched_json: scored.unmatched_json,
          updated_at: now,
        })
        .where(eq(matches.id, existing.id));
    } else {
      const matchId = `mtch_${now}_${Math.random().toString(36).substring(2, 7)}`;
      await db.insert(matches).values({
        id: matchId,
        kind: "buyer_property",
        requirement_id: req.id,
        property_id: prop.id,
        type: scored.type,
        score: scored.score,
        matched_json: scored.matched_json,
        unmatched_json: scored.unmatched_json,
        status: "new",
        created_at: now,
        updated_at: now,
      });
    }
    matchCount++;
  }

  return matchCount;
}

/**
 * Match one Developer Requirement against active land properties using SQL filters
 */
export async function matchDeveloperRequirement(
  requirementId: string,
  db: any
): Promise<number> {
  const req = await db
    .select()
    .from(developerRequirements)
    .where(
      and(
        eq(developerRequirements.id, requirementId),
        inArray(developerRequirements.status, ["active", "approved"]),
        isNull(developerRequirements.deleted_at)
      )
    )
    .get();

  if (!req) return 0;

  const tolerances = await getTolerances(db);
  const sizeTol = tolerances.size_tolerance_pct / 100;

  let preferredAreas: string[] = [];
  try {
    preferredAreas = JSON.parse(req.areas || "[]");
  } catch {
    preferredAreas = [];
  }

  const minSizeSqft = req.size_min_sqft || 0;
  const maxSizeSqft = req.size_max_sqft;
  const effectiveMinSize = minSizeSqft > 0 ? minSizeSqft * (1 - sizeTol) : 0;
  const effectiveMaxSize = maxSizeSqft * (1 + sizeTol);

  // Land / Joint venture categories
  const candidateProps = await db
    .select()
    .from(properties)
    .where(
      and(
        inArray(properties.status, ["active", "approved"]),
        isNull(properties.deleted_at),
        or(
          inArray(properties.category, [
            "land",
            "commercial-plot",
            "residential-plot",
            "development-land",
            "joint-venture",
          ]),
          eq(properties.purpose, "development")
        ),
        lte(properties.size_sqft, effectiveMaxSize),
        gte(properties.size_sqft, effectiveMinSize)
      )
    )
    .all();

  const now = Date.now();
  let matchCount = 0;

  for (const prop of candidateProps) {
    const scored = scoreDeveloperMatch(
      {
        areas: preferredAreas,
        size_min_sqft: req.size_min_sqft,
        size_max_sqft: req.size_max_sqft,
        road_width_min: req.road_width_min,
      },
      prop
    );

    const existing = await db
      .select({ id: matches.id })
      .from(matches)
      .where(
        and(
          eq(matches.kind, "developer_land"),
          eq(matches.requirement_id, req.id),
          eq(matches.property_id, prop.id)
        )
      )
      .get();

    if (existing) {
      await db
        .update(matches)
        .set({
          type: scored.type,
          score: scored.score,
          matched_json: scored.matched_json,
          unmatched_json: scored.unmatched_json,
          updated_at: now,
        })
        .where(eq(matches.id, existing.id));
    } else {
      const matchId = `mtch_dev_${now}_${Math.random().toString(36).substring(2, 7)}`;
      await db.insert(matches).values({
        id: matchId,
        kind: "developer_land",
        requirement_id: req.id,
        property_id: prop.id,
        type: scored.type,
        score: scored.score,
        matched_json: scored.matched_json,
        unmatched_json: scored.unmatched_json,
        status: "new",
        created_at: now,
        updated_at: now,
      });
    }
    matchCount++;
  }

  return matchCount;
}

/**
 * Match a Property against all active Buyer & Developer requirements using indexed SQL filters
 */
export async function matchProperty(propertyId: string, db: any): Promise<number> {
  const prop = await db
    .select()
    .from(properties)
    .where(
      and(
        eq(properties.id, propertyId),
        inArray(properties.status, ["active", "approved"]),
        isNull(properties.deleted_at)
      )
    )
    .get();

  if (!prop) return 0;

  const tolerances = await getTolerances(db);
  const priceTol = tolerances.price_tolerance_pct / 100;
  const sizeTol = tolerances.size_tolerance_pct / 100;

  // Find candidate buyer requirements in SQL
  // Property price must be within budget range widened by tolerance
  // i.e. req.budget_max * (1 + priceTol) >= prop.asking_price => req.budget_max >= prop.asking_price / (1 + priceTol)
  const minBudgetRequired = prop.asking_price / (1 + priceTol);
  const minSizeRequired = prop.size_sqft / (1 + sizeTol);

  const candidateBuyerReqs = await db
    .select()
    .from(buyerRequirements)
    .where(
      and(
        inArray(buyerRequirements.status, ["active", "approved"]),
        isNull(buyerRequirements.deleted_at),
        eq(buyerRequirements.category, prop.category),
        gte(buyerRequirements.budget_max, minBudgetRequired),
        gte(buyerRequirements.size_max_sqft, minSizeRequired)
      )
    )
    .all();

  const now = Date.now();
  let matchCount = 0;

  for (const req of candidateBuyerReqs) {
    let preferredAreas: string[] = [];
    try {
      preferredAreas = JSON.parse(req.areas || "[]");
    } catch {
      preferredAreas = [];
    }

    const scored = scoreBuyerMatch(
      {
        category: req.category,
        areas: preferredAreas,
        budget_min: req.budget_min,
        budget_max: req.budget_max,
        size_min_sqft: req.size_min_sqft,
        size_max_sqft: req.size_max_sqft,
        road_width_min: req.road_width_min,
      },
      prop
    );

    const existing = await db
      .select({ id: matches.id })
      .from(matches)
      .where(
        and(
          eq(matches.kind, "buyer_property"),
          eq(matches.requirement_id, req.id),
          eq(matches.property_id, prop.id)
        )
      )
      .get();

    if (existing) {
      await db
        .update(matches)
        .set({
          type: scored.type,
          score: scored.score,
          matched_json: scored.matched_json,
          unmatched_json: scored.unmatched_json,
          updated_at: now,
        })
        .where(eq(matches.id, existing.id));
    } else {
      const matchId = `mtch_${now}_${Math.random().toString(36).substring(2, 7)}`;
      await db.insert(matches).values({
        id: matchId,
        kind: "buyer_property",
        requirement_id: req.id,
        property_id: prop.id,
        type: scored.type,
        score: scored.score,
        matched_json: scored.matched_json,
        unmatched_json: scored.unmatched_json,
        status: "new",
        created_at: now,
        updated_at: now,
      });
    }
    matchCount++;
  }

  // Developer Land Matching if development candidate
  const isLand =
    ["land", "commercial-plot", "residential-plot", "development-land"].includes(
      prop.category
    ) || prop.purpose === "development";

  if (isLand) {
    const candidateDevReqs = await db
      .select()
      .from(developerRequirements)
      .where(
        and(
          inArray(developerRequirements.status, ["active", "approved"]),
          isNull(developerRequirements.deleted_at),
          gte(developerRequirements.size_max_sqft, minSizeRequired)
        )
      )
      .all();

    for (const req of candidateDevReqs) {
      let preferredAreas: string[] = [];
      try {
        preferredAreas = JSON.parse(req.areas || "[]");
      } catch {
        preferredAreas = [];
      }

      const scored = scoreDeveloperMatch(
        {
          areas: preferredAreas,
          size_min_sqft: req.size_min_sqft,
          size_max_sqft: req.size_max_sqft,
          road_width_min: req.road_width_min,
        },
        prop
      );

      const existing = await db
        .select({ id: matches.id })
        .from(matches)
        .where(
          and(
            eq(matches.kind, "developer_land"),
            eq(matches.requirement_id, req.id),
            eq(matches.property_id, prop.id)
          )
        )
        .get();

      if (existing) {
        await db
          .update(matches)
          .set({
            type: scored.type,
            score: scored.score,
            matched_json: scored.matched_json,
            unmatched_json: scored.unmatched_json,
            updated_at: now,
          })
          .where(eq(matches.id, existing.id));
      } else {
        const matchId = `mtch_dev_${now}_${Math.random().toString(36).substring(2, 7)}`;
        await db.insert(matches).values({
          id: matchId,
          kind: "developer_land",
          requirement_id: req.id,
          property_id: prop.id,
          type: scored.type,
          score: scored.score,
          matched_json: scored.matched_json,
          unmatched_json: scored.unmatched_json,
          status: "new",
          created_at: now,
          updated_at: now,
        });
      }
      matchCount++;
    }
  }

  return matchCount;
}

/**
 * Enqueue a match job into match_jobs table
 */
export async function enqueueMatchJob(
  type: "property" | "requirement",
  recordId: string,
  db: any
): Promise<void> {
  const now = Date.now();
  const id = `job_${now}_${Math.random().toString(36).substring(2, 7)}`;
  await db.insert(matchJobs).values({
    id,
    type,
    record_id: recordId,
    status: "pending",
    attempts: 0,
    created_at: now,
    updated_at: now,
  });
}

/**
 * Process pending match jobs in batches of up to 20
 */
export async function processMatchJobs(
  batchSize: number = 20,
  db: any
): Promise<{ processed: number; succeeded: number; failed: number }> {
  const pendingJobs = await db
    .select()
    .from(matchJobs)
    .where(
      and(
        eq(matchJobs.status, "pending"),
        isNull(matchJobs.deleted_at)
      )
    )
    .limit(batchSize)
    .all();

  let succeeded = 0;
  let failed = 0;

  for (const job of pendingJobs) {
    const now = Date.now();
    await db
      .update(matchJobs)
      .set({ status: "processing", attempts: job.attempts + 1, updated_at: now })
      .where(eq(matchJobs.id, job.id));

    try {
      if (job.type === "property") {
        await matchProperty(job.record_id, db);
      } else if (job.type === "requirement") {
        // Try buyer requirement first
        const bReq = await db
          .select({ id: buyerRequirements.id })
          .from(buyerRequirements)
          .where(eq(buyerRequirements.id, job.record_id))
          .get();

        if (bReq) {
          await matchBuyerRequirement(job.record_id, db);
        } else {
          await matchDeveloperRequirement(job.record_id, db);
        }
      }

      await db
        .update(matchJobs)
        .set({ status: "done", updated_at: Date.now() })
        .where(eq(matchJobs.id, job.id));
      succeeded++;
    } catch (err: any) {
      console.error(`Error processing match job ${job.id}:`, err);
      await db
        .update(matchJobs)
        .set({
          status: "failed",
          error_message: String(err?.message || err),
          updated_at: Date.now(),
        })
        .where(eq(matchJobs.id, job.id));
      failed++;
    }
  }

  // If no pending jobs were in the queue, run matching for all active approved properties
  // so the system always has up-to-date matches when admin clicks "Run matching now"
  if (pendingJobs.length === 0) {
    const activeProps = await db
      .select({ id: properties.id })
      .from(properties)
      .where(
        and(
          inArray(properties.status, ["active", "approved"]),
          isNull(properties.deleted_at)
        )
      )
      .limit(batchSize)
      .all();

    for (const p of activeProps) {
      try {
        await matchProperty(p.id, db);
        succeeded++;
      } catch (err) {
        failed++;
      }
    }
  }

  return {
    processed: pendingJobs.length || succeeded + failed,
    succeeded,
    failed,
  };
}

