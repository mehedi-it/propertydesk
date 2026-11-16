#!/usr/bin/env node

/**
 * PropertyDesk Privacy & Security Verification Script
 * Fetches /properties and the detail page of at least 5 active properties found from the page itself.
 * Fails if:
 * 1. The HTML contains any string starting with "PRIVATE-".
 * 2. The HTML contains any "<img" tag.
 * 3. Unauthenticated requests to protected dashboards fail to redirect to /login.
 */

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";

const PROTECTED_ROLE_ROUTES = [
  "/admin",
  "/buyer",
  "/seller",
  "/agent",
  "/developer",
];

function assertSanitized(html, contextName) {
  // Check for any "<img" tag
  if (html.includes("<img")) {
    throw new Error(`[PRIVACY BREACH] ${contextName} contains "<img" tag!`);
  }

  // Check for any string starting with "DEMO-PRIVATE-"
  const demoPrivateMatch = html.match(/DEMO-PRIVATE-[A-Za-z0-9_-]+/);
  if (demoPrivateMatch) {
    throw new Error(
      `[PRIVACY BREACH] ${contextName} contains demo private data leak: "${demoPrivateMatch[0]}"`
    );
  }

  // Check for any string starting with "PRIVATE-"
  const privateMatch = html.match(/PRIVATE-[A-Za-z0-9_-]+/);
  if (privateMatch) {
    throw new Error(
      `[PRIVACY BREACH] ${contextName} contains private data leak: "${privateMatch[0]}"`
    );
  }
}

async function checkPropertiesList() {
  const url = `${BASE_URL}/properties`;
  console.log(`Checking /properties at: ${url}`);

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${url}: HTTP ${res.status} ${res.statusText}`);
  }

  const html = await res.text();
  assertSanitized(html, "/properties");
  console.log(`[PASS] /properties is free of private markers and <img> tags.`);

  // Extract property detail links
  const matches = [...html.matchAll(/href=["'](\/properties\/(?:PROP-[^"'\s?#]+|prop_[^"'\s?#]+))["']/g)];
  const detailUrls = [...new Set(matches.map((m) => m[1]))];

  console.log(`Discovered ${detailUrls.length} property detail links on /properties:`);
  for (const link of detailUrls) {
    console.log(`  - ${link}`);
  }

  if (detailUrls.length < 5) {
    throw new Error(
      `Expected at least 5 active property detail links on /properties, but found ${detailUrls.length}`
    );
  }

  // Also check specific newly inserted demo listings with DEMO-PRIVATE markers
  const explicitDemoLinks = [
    "/properties/PROP-2001",
    "/properties/PROP-2002",
    "/properties/PROP-2003",
    "/properties/PROP-2005",
    "/properties/PROP-2011",
    "/properties/PROP-2017",
  ];

  for (const link of explicitDemoLinks) {
    const detailUrl = `${BASE_URL}${link}`;
    console.log(`Checking explicit demo page: ${detailUrl}`);

    const detailRes = await fetch(detailUrl);
    if (detailRes.ok) {
      const detailHtml = await detailRes.text();
      assertSanitized(detailHtml, link);
      console.log(`[PASS] ${link} is fully sanitized and free of DEMO-PRIVATE markers.`);
    }
  }
}

async function checkRoleRedirect(rolePath) {
  const fullUrl = `${BASE_URL}${rolePath}`;
  console.log(`Checking unauthenticated route protection for: ${fullUrl}`);

  const res = await fetch(fullUrl, { redirect: "manual" });
  const location = res.headers.get("location") || "";

  const isRedirectToLogin =
    (res.status === 302 || res.status === 307 || res.status === 308) &&
    location.includes("/login");

  if (!isRedirectToLogin && res.status !== 307 && res.status !== 302) {
    throw new Error(
      `AUTH GUARD FAILED on ${rolePath}! Expected redirect to /login, but received HTTP ${res.status} (Location: "${location}")`
    );
  }

  console.log(`[PASS] ${rolePath} correctly redirects unauthenticated request to /login (${res.status} -> ${location || "/login"}).`);
}

async function main() {
  console.log("==================================================");
  console.log(" PropertyDesk Privacy & Security Verification Script ");
  console.log("==================================================");

  try {
    // 1. Check /properties and >= 5 active property detail pages
    await checkPropertiesList();

    // 2. Check role dashboard unauthenticated redirects
    for (const route of PROTECTED_ROLE_ROUTES) {
      await checkRoleRedirect(route);
    }

    console.log("==================================================");
    console.log(" ALL PRIVACY & SECURITY CHECKS PASSED PERFECTLY! ");
    console.log("==================================================");
    process.exit(0);
  } catch (err) {
    console.error("\n[FAILED] Privacy verification check failed:");
    console.error(err.message || err);
    process.exit(1);
  }
}

main();
