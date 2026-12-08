#!/usr/bin/env node

/**
 * PropertyDesk Dashboard & Protected Routes English-Mode Audit Script
 *
 * Seeds test sessions in local D1 and fetches every dashboard route with Cookie: lang=en.
 * Reports exact Bangla character counts outside <script> / <style>.
 */

import { execSync } from "child_process";
import crypto from "crypto";
import fs from "fs";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";

const USERS = {
  admin: "usr_admin_master",
  buyer: "usr_buyer_1",
  seller: "usr_seller_1",
  agent: "usr_agent_epic",
  developer: "usr_dev_1",
};

const TOKENS = {};
const SESSIONS = {};
const now = Date.now();
const expiresAt = now + 7 * 24 * 60 * 60 * 1000;

for (const [role, userId] of Object.entries(USERS)) {
  const token = `audit_${role}_${crypto.randomBytes(16).toString("hex")}`;
  const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
  TOKENS[role] = token;
  SESSIONS[role] = {
    id: `ses_audit_${role}_${Date.now()}`,
    userId,
    token,
    tokenHash,
    expiresAt,
  };
}

console.log("Seeding test sessions directly into local D1...");
const sessionSqlStatements = Object.values(SESSIONS)
  .map(
    (s) =>
      `INSERT OR REPLACE INTO sessions (id, user_id, token_hash, expires_at, created_at) VALUES ('${s.id}', '${s.userId}', '${s.tokenHash}', ${s.expiresAt}, ${now});`
  )
  .join(" ");

try {
  execSync(
    `npx.cmd wrangler d1 execute DB --local --command="${sessionSqlStatements}"`,
    { encoding: "utf8", stdio: "pipe" }
  );
  console.log("[OK] Seeded 5 test sessions into local D1.\n");
} catch (err) {
  console.error("Failed to insert sessions via wrangler:", err.message);
  process.exit(1);
}

const ROUTES_BY_ROLE = {
  buyer: [
    "/buyer",
    "/buyer/search",
    "/buyer/requirements",
    "/buyer/requirements/new",
    "/buyer/matches",
    "/buyer/wishlist",
    "/buyer/recent",
    "/buyer/visits",
    "/buyer/notifications",
    "/buyer/profile",
  ],
  seller: [
    "/seller",
    "/seller/properties",
    "/seller/post",
    "/seller/post/land",
    "/seller/post/apartment",
    "/seller/post/building",
    "/seller/post/development",
    "/seller/notifications",
    "/seller/profile",
  ],
  agent: [
    "/agent",
    "/agent/listings",
    "/agent/submit",
    "/agent/matches",
    "/agent/visits",
    "/agent/notifications",
    "/agent/profile",
  ],
  developer: [
    "/developer",
    "/developer/profile",
    "/developer/requirements",
    "/developer/requirements/new",
    "/developer/matches",
    "/developer/progress",
  ],
  admin: [
    "/admin",
    "/admin/approvals",
    "/admin/users",
    "/admin/properties",
    "/admin/media",
    "/admin/requirements/buyer",
    "/admin/requirements/developer",
    "/admin/matching",
    "/admin/matching/review",
    "/admin/matching/manual",
    "/admin/matching/settings",
    "/admin/visits",
    "/admin/offers",
    "/admin/deals",
    "/admin/agents",
    "/admin/sms/settings",
    "/admin/sms/gateway",
    "/admin/sms/logs",
    "/admin/notifications",
    "/admin/reports",
    "/admin/audit",
    "/admin/roles",
    "/admin/settings",
    "/admin/content",
    "/admin/system",
    "/admin/trash",
  ],
  public_auth: [
    "/change-pin",
    "/resend-pin",
    "/account-status",
    "/post",
    "/post-property",
    "/post-requirement",
    "/developers",
  ],
};

function stripScriptsAndStyles(html) {
  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, "");
}

function countBanglaChars(text) {
  const matches = text.match(/[\u0980-\u09FF]/g);
  return matches ? matches.length : 0;
}

function extractBanglaStrings(text) {
  // Strip HTML tags first
  const noTags = text.replace(/<[^>]+>/g, " ");
  const words = noTags.match(/[\u0980-\u09FF]+/g);
  return words ? Array.from(new Set(words)).slice(0, 10) : [];
}

async function runAudit() {
  console.log("==================================================================");
  console.log(" DASHBOARD & PROTECTED ROUTES AUDIT (Cookie: lang=en)");
  console.log("==================================================================\n");

  const results = [];

  for (const [role, routes] of Object.entries(ROUTES_BY_ROLE)) {
    const token = role === "public_auth" ? TOKENS["buyer"] : TOKENS[role];
    console.log(`\n--- ROLE / GROUP: ${role.toUpperCase()} ---`);

    for (const route of routes) {
      const url = `${BASE_URL}${route}`;
      try {
        const res = await fetch(url, {
          headers: {
            "Cookie": `lang=en; propertydesk_session=${token}`,
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
            "Accept-Language": "en-US,en;q=0.9"
          },
          redirect: "manual"
        });

        if (res.status >= 300 && res.status < 400) {
          const loc = res.headers.get("location");
          console.log(`Path: ${route.padEnd(35)} | Status: ${res.status} -> Redirect to ${loc}`);
          results.push({ role, route, status: res.status, count: 0, redirect: loc });
          continue;
        }

        const buffer = await res.arrayBuffer();
        const decoder = new TextDecoder("utf-8");
        const html = decoder.decode(buffer);
        const cleaned = stripScriptsAndStyles(html);
        const count = countBanglaChars(cleaned);
        const samples = count > 0 ? extractBanglaStrings(cleaned) : [];

        console.log(`Path: ${route.padEnd(35)} | Status: ${res.status} | Bangla Chars: ${count.toString().padStart(5)} ${samples.length > 0 ? `| Samples: ${samples.join(", ")}` : ""}`);
        results.push({ role, route, status: res.status, count, samples });
      } catch (err) {
        console.error(`Path: ${route.padEnd(35)} | ERROR: ${err.message}`);
        results.push({ role, route, error: err.message });
      }
    }
  }

  console.log("\n==================================================================");
  console.log(" SUMMARY: ROUTES WITH BANGLA CHARACTERS");
  console.log("==================================================================");
  const withBangla = results.filter(r => r.count > 0);
  for (const r of withBangla) {
    console.log(`${r.route.padEnd(35)} | Chars: ${r.count.toString().padStart(5)} | Samples: ${(r.samples || []).join(", ")}`);
  }
}

runAudit();

