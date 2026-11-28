#!/usr/bin/env node

import { execSync } from "child_process";
import crypto from "crypto";
import fs from "fs";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";

// Role user mappings
const USERS = {
  admin: "usr_admin_master",
  buyer: "usr_buyer_1",
  seller: "usr_seller_1",
  agent: "usr_agent_epic",
  developer: "usr_dev_1",
};

// Generate random tokens and SHA-256 hashes
const TOKENS = {};
const SESSIONS = {};
const now = Date.now();
const expiresAt = now + 7 * 24 * 60 * 60 * 1000;

for (const [role, userId] of Object.entries(USERS)) {
  const token = `smoke_${role}_${crypto.randomBytes(24).toString("hex")}`;
  const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
  TOKENS[role] = token;
  SESSIONS[role] = {
    id: `ses_smoke_${role}_${Date.now()}`,
    userId,
    token,
    tokenHash,
    expiresAt,
  };
}

console.log("==================================================");
console.log(" PropertyDesk Comprehensive Role-Based Smoke Test     ");
console.log("==================================================");

// 1. Seed sessions in local D1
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
  console.log("[OK] Successfully seeded 5 test sessions into local D1.\n");
} catch (err) {
  console.error("Failed to insert sessions via wrangler:", err.message);
  process.exit(1);
}

// 2. Route definitions with concrete demo IDs
const PUBLIC_ROUTES = [
  "/",
  "/properties",
  "/properties/PROP-1001",
  "/properties/PROP-1002",
  "/post-property",
  "/post-requirement",
  "/developers",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/register",
  "/register/buyer",
  "/register/seller",
  "/register/agent",
  "/register/developer",
  "/register/submitted",
  "/register/pending",
  "/login",
  "/resend-pin",
  "/change-pin",
  "/account-status",
  "/ui-states",
  "/ui-states/design-system",
  "/ui-states/empty-states",
  "/ui-states/loading-skeletons",
  "/ui-states/error-success-alerts",
  "/ui-states/confirmation-dialogs",
  "/ui-states/rejection-reason-modal",
  "/ui-states/access-denied",
  "/ui-states/page-not-found",
  "/ui-states/session-expired",
  "/post",
  "/buyer-guide",
  "/developer-guide",
  "/api/health",
];

const BUYER_ROUTES = [
  "/buyer",
  "/buyer/search",
  "/buyer/requirements",
  "/buyer/requirements/new",
  "/buyer/requirements/REQ-B-502",
  "/buyer/matches",
  "/buyer/wishlist",
  "/buyer/recent",
  "/buyer/visits",
  "/buyer/notifications",
  "/buyer/profile",
];

const SELLER_ROUTES = [
  "/seller",
  "/seller/properties",
  "/seller/post",
  "/seller/post/land",
  "/seller/post/apartment",
  "/seller/post/building",
  "/seller/post/development",
  "/seller/properties/prop_demo_1002",
  "/seller/properties/prop_demo_1002/correction",
  "/seller/notifications",
  "/seller/profile",
];

const AGENT_ROUTES = [
  "/agent",
  "/agent/listings",
  "/agent/submit",
  "/agent/listings/prop_demo_1003",
  "/agent/matches",
  "/agent/visits",
  "/agent/notifications",
  "/agent/profile",
];

const DEVELOPER_ROUTES = [
  "/developer",
  "/developer/profile",
  "/developer/requirements",
  "/developer/requirements/new",
  "/developer/matches",
  "/developer/progress",
];

const ADMIN_ROUTES = [
  "/admin",
  "/admin/approvals",
  "/admin/users",
  "/admin/users/usr_buyer_1",
  "/admin/properties",
  "/admin/properties/prop_demo_1001/review",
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
  "/admin/deals/deal_demo_1",
  "/admin/agents",
  "/admin/sms/settings",
  "/admin/sms/gateway",
  "/admin/sms/logs",
  "/admin/notifications",
  "/admin/reports",
  "/admin/reports/properties",
  "/admin/audit",
  "/admin/roles",
  "/admin/settings",
  "/admin/content",
  "/admin/system",
  "/admin/trash",
];

// Cross-role guard test targets
const CROSS_ROLE_TESTS = [
  { role: "buyer", forbiddenPath: "/admin" },
  { role: "buyer", forbiddenPath: "/seller" },
  { role: "buyer", forbiddenPath: "/agent" },
  { role: "buyer", forbiddenPath: "/developer" },
  { role: "seller", forbiddenPath: "/admin" },
  { role: "seller", forbiddenPath: "/buyer" },
  { role: "agent", forbiddenPath: "/admin" },
  { role: "developer", forbiddenPath: "/admin" },
];

const testResults = [];
let failureCount = 0;

async function testRoute({ route, role = null, expectedStatus = 200, isCrossRole = false }) {
  const url = `${BASE_URL}${route}`;
  const headers = {};
  if (role) {
    headers["Cookie"] = `propertydesk_session=${TOKENS[role]}`;
  }

  const res = await fetch(url, { headers, redirect: "manual" });
  const status = res.status;
  const location = res.headers.get("location") || "";
  let html = "";
  if (status !== 307 && status !== 308 && status !== 302 && status !== 301) {
    html = await res.text();
  }

  const errors = [];

  // Check status 500
  if (status === 500) {
    errors.push("Server Error: HTTP 500");
  }

  // Check error texts in HTML
  if (html.includes("Application error") || html.includes("Internal Server Error")) {
    errors.push("Crash text in HTML (Application error / Internal Server Error)");
  }

  // Cross-role guard check: should NOT reach HTTP 200 on another role's private dashboard
  if (isCrossRole) {
    if (status === 200) {
      errors.push(`Role '${role}' was able to access forbidden '${route}' with HTTP 200 (Expected redirect)!`);
    }
  } else {
    // Normal intended access
    const isUiState = route.startsWith("/ui-states");
    const isAlias = ["/post", "/buyer-guide", "/developer-guide"].includes(route);
    if (isUiState) {
      // In production, /ui-states/* routes are safely disabled (HTTP 404); in dev, HTTP 200
      if (status !== 200 && status !== 404) {
        errors.push(`Expected HTTP 200 (dev) or 404 (production), got ${status}`);
      }
    } else if (!isAlias && expectedStatus === 200 && status !== 200) {
      errors.push(`Expected HTTP 200, got ${status}${location ? ` -> ${location}` : ""}`);
    } else if (isAlias && status !== 200 && status !== 307 && status !== 308) {
      errors.push(`Expected HTTP 200 or redirect for alias, got ${status}${location ? ` -> ${location}` : ""}`);
    }
  }

  // Check privacy leaks and image tags (outside admin pages)
  if (!route.startsWith("/admin")) {
    const privateMatch = html.match(/PRIVATE-[A-Za-z0-9_-]+/);
    if (privateMatch) {
      errors.push(`Private data leaked outside admin: "${privateMatch[0]}"`);
    }

    if (html.includes("<img")) {
      errors.push(`<img> tag leaked outside admin in '${route}'`);
    }
  }

  const passed = errors.length === 0;
  if (!passed) {
    failureCount++;
  }

  testResults.push({
    route,
    role: role || "public",
    status,
    location,
    passed,
    errors,
  });

  const icon = passed ? "[PASS]" : "[FAIL]";
  console.log(`${icon} ${route.padEnd(45)} (${(role || "public").padEnd(10)}) -> ${status} ${location || ""}`);
  if (!passed) {
    for (const e of errors) {
      console.error(`       ERROR: ${e}`);
    }
  }
}

async function main() {
  console.log("--- 1. Testing Public Routes (No Cookie) ---");
  for (const route of PUBLIC_ROUTES) {
    await testRoute({ route, role: null, expectedStatus: 200 });
  }

  console.log("\n--- 2. Testing Buyer Routes ---");
  for (const route of BUYER_ROUTES) {
    await testRoute({ route, role: "buyer", expectedStatus: 200 });
  }

  console.log("\n--- 3. Testing Seller Routes ---");
  for (const route of SELLER_ROUTES) {
    await testRoute({ route, role: "seller", expectedStatus: 200 });
  }

  console.log("\n--- 4. Testing Agent Routes ---");
  for (const route of AGENT_ROUTES) {
    await testRoute({ route, role: "agent", expectedStatus: 200 });
  }

  console.log("\n--- 5. Testing Developer Routes ---");
  for (const route of DEVELOPER_ROUTES) {
    await testRoute({ route, role: "developer", expectedStatus: 200 });
  }

  console.log("\n--- 6. Testing Admin Routes ---");
  for (const route of ADMIN_ROUTES) {
    await testRoute({ route, role: "admin", expectedStatus: 200 });
  }

  console.log("\n--- 7. Testing Cross-Role Boundary Protection ---");
  for (const cross of CROSS_ROLE_TESTS) {
    await testRoute({ route: cross.forbiddenPath, role: cross.role, isCrossRole: true });
  }

  // Generate docs/SMOKE.md
  console.log("\nWriting results to docs/SMOKE.md...");
  let md = `# PropertyDesk — Automated Smoke Test Report

Date: ${new Date().toISOString()}  
Target: \`${BASE_URL}\`  
Total Routes Tested: ${testResults.length}  
Passed: ${testResults.filter((r) => r.passed).length}  
Failed: ${failureCount}  

## Summary of Verification Rules
1. **Zero HTTP 500 / Application Errors**: Verified across every public and authenticated route.
2. **Strict Privacy Leak Prevention**: Zero occurrences of \`PRIVATE-\` data or markers on any public or client screens.
3. **Property Image Isolation**: Zero \`<img>\` tags outside admin management pages.
4. **Role Isolation & Access Control**: Verified that roles are strictly blocked and redirected away from dashboards belonging to other roles.

---

## Detailed Route Results

| Status | Route | Role Tested | HTTP Status | Issues Detected |
|---|---|---|---|---|
`;

  for (const r of testResults) {
    const icon = r.passed ? "PASS" : "FAIL";
    const issues = r.errors.length > 0 ? r.errors.join("; ") : "None";
    md += `| ${icon} | \`${r.route}\` | ${r.role} | ${r.status}${r.location ? ` -> ${r.location}` : ""} | ${issues} |\n`;
  }

  fs.writeFileSync("docs/SMOKE.md", md, "utf8");
  console.log("docs/SMOKE.md successfully generated.");

  if (failureCount > 0) {
    console.error(`\n[FAIL] Smoke test encountered ${failureCount} issue(s).`);
    process.exit(1);
  } else {
    console.log("\n==================================================");
    console.log(" ALL SMOKE TESTS PASSED WITH ZERO ERRORS!         ");
    console.log("==================================================");
    process.exit(0);
  }
}

main();

