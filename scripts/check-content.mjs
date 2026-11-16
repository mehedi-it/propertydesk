#!/usr/bin/env node

/**
 * PropertyDesk Content Safety & Dynamic Pages Verification Script
 * 
 * Rules checked:
 * 1. Every registry key in lib/content/registry.ts MUST have a non-empty defaultBn.
 * 2. No public page or component may use dangerouslySetInnerHTML with content.
 * 3. Every public page or route importing getContent or contact-settings MUST have:
 *    export const dynamic = "force-dynamic";
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

let errors = [];

console.log("==================================================");
console.log(" PropertyDesk Content & Dynamic Route Validator       ");
console.log("==================================================");

// -----------------------------------------------------------------
// Check 1: Registry defaults check
// -----------------------------------------------------------------
console.log("\n[1/3] Verifying lib/content/registry.ts defaults...");
const registryPath = path.join(rootDir, "lib", "content", "registry.ts");
if (!fs.existsSync(registryPath)) {
  errors.push("lib/content/registry.ts does not exist!");
} else {
  const content = fs.readFileSync(registryPath, "utf-8");
  // Simple regex parser for items in CONTENT_REGISTRY
  const keyMatches = Array.from(content.matchAll(/([a-zA-Z0-9_]+):\s*\{\s*key:\s*"([^"]+)"/g));
  
  for (const m of keyMatches) {
    const key = m[2];
    const keyBlockRegex = new RegExp(`${key}:\\s*\\{[\\s\\S]*?\\n\\s*\\},`, "g");
    const blockMatch = content.match(keyBlockRegex);
    if (blockMatch) {
      const block = blockMatch[0];
      if (!block.includes("defaultBn:") || block.includes('defaultBn: ""') || block.includes("defaultBn: ''")) {
        errors.push(`Registry item '${key}' lacks a valid defaultBn!`);
      }
    }
  }
  console.log(`Verified ${keyMatches.length} registry entries.`);
}

// -----------------------------------------------------------------
// Check 2: No raw HTML from content (dangerouslySetInnerHTML)
// -----------------------------------------------------------------
console.log("\n[2/3] Checking for dangerouslySetInnerHTML on content...");
function scanForRawHtml(dir) {
  const files = fs.readdirSync(dir);
  for (const f of files) {
    const fullPath = path.join(dir, f);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      if (f !== "node_modules" && f !== ".next" && f !== ".open-next" && f !== ".wrangler" && f !== "design") {
        scanForRawHtml(fullPath);
      }
    } else if (f.endsWith(".tsx") || f.endsWith(".ts")) {
      const src = fs.readFileSync(fullPath, "utf-8");
      // Strip JSON-LD schema scripts (both self-closing and with closing tag) before checking for content dangerouslySetInnerHTML
      const cleanSrc = src
        .replace(/<script[^>]*type=["']application\/ld\+json["'][^>]*\/>/gi, "")
        .replace(/<script[^>]*type=["']application\/ld\+json["'][\s\S]*?<\/script>/gi, "");
      if (cleanSrc.includes("dangerouslySetInnerHTML")) {
        // Exclude specific trusted SVG or static schema scripts if any
        if (cleanSrc.includes("getContent") || cleanSrc.includes("contentSettings") || cleanSrc.includes("siteContent")) {
          errors.push(`File ${fullPath.replace(rootDir, "")} renders content via dangerouslySetInnerHTML!`);
        }
      }
    }
  }
}
scanForRawHtml(path.join(rootDir, "app"));
scanForRawHtml(path.join(rootDir, "components"));

// -----------------------------------------------------------------
// Check 3: Every page importing getContent or contact-settings has force-dynamic
// -----------------------------------------------------------------
console.log("\n[3/3] Checking force-dynamic on pages importing content/settings...");
function scanPages(dir) {
  const entries = fs.readdirSync(dir);
  for (const entry of entries) {
    const fullPath = path.join(dir, entry);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      if (entry !== "node_modules" && entry !== ".next" && entry !== "api") {
        scanPages(fullPath);
      }
    } else if (entry === "page.tsx") {
      const code = fs.readFileSync(fullPath, "utf-8");
      const relativePath = path.relative(rootDir, fullPath).replace(/\\/g, "/");

      const importsContent = code.includes("getContent") || code.includes("getContactSettings") || code.includes("getContentSettings");
      
      if (importsContent) {
        const hasForceDynamic = code.includes('dynamic = "force-dynamic"') || code.includes("dynamic = 'force-dynamic'");
        if (!hasForceDynamic) {
          errors.push(`Page '${relativePath}' imports content/settings but lacks: export const dynamic = "force-dynamic";`);
        }
      }
    }
  }
}
scanPages(path.join(rootDir, "app"));

// -----------------------------------------------------------------
// Summary
// -----------------------------------------------------------------
if (errors.length > 0) {
  console.error(`\n[FAILED] ${errors.length} validation issue(s) detected:`);
  errors.forEach((err, idx) => console.error(`  ${idx + 1}. ${err}`));
  process.exit(1);
} else {
  console.log("\n[PASS] All content safety & dynamic page checks passed perfectly!\n");
  process.exit(0);
}

