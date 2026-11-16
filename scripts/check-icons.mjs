#!/usr/bin/env node

/**
 * PropertyDesk Icon & External Asset Verification Script
 * 
 * Verifies:
 * 1. Every used icon name has a mapping in components/ui/icon.tsx.
 * 2. No file loads a font or stylesheet from an external host.
 * 3. Self-hosted font file exists and is readable.
 */

import fs from "fs";
import path from "path";
import { ICON_MAP } from "../lib/icons.ts";

console.log("==================================================");
console.log(" PropertyDesk Icon & External Asset Verification     ");
console.log("==================================================\n");

let failed = false;

// 1. Verify self-hosted font file exists
const fontPath = path.resolve("public/fonts/material-symbols-outlined.woff2");
if (!fs.existsSync(fontPath)) {
  console.error(`[FAIL] Missing self-hosted font file at ${fontPath}`);
  failed = true;
} else {
  const size = fs.statSync(fontPath).size;
  console.log(`[PASS] Self-hosted Material Symbols font present (${Math.round(size / 1024)} KB).`);
}

// 2. Scan codebase for used icons
function walk(dir, fileList = []) {
  if (!fs.existsSync(dir)) return fileList;
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const full = path.join(dir, file);
    if (["node_modules", ".git", ".next", ".open-next", "backups"].includes(file)) continue;
    const stat = fs.statSync(full);
    if (stat.isDirectory()) walk(full, fileList);
    else if (/\.(tsx|ts|jsx|js|css|html)$/.test(file)) fileList.push(full);
  }
  return fileList;
}

const sourceFiles = walk("app").concat(walk("components")).concat(walk("lib"));

const iconMatches = new Set();
const spanRegex = /<span[^>]*class(?:Name)?=["\'][^"\']*material-symbols[^"\']*["\'][^>]*>([^<]+)<\/span>/g;
const iconPropRegex = /\bicon:\s*["']([a-zA-Z0-9_-]+)["']/g;
const iconComponentRegex = /<Icon[^>]*name=["']([a-zA-Z0-9_-]+)["']/g;

for (const f of sourceFiles) {
  const content = fs.readFileSync(f, "utf8");
  let m;

  while ((m = spanRegex.exec(content)) !== null) {
    const text = m[1].trim();
    // Ignore JSX expressions like {icon} or ternary
    if (text.startsWith("{") && text.endsWith("}")) {
      const subMatches = text.match(/["']([a-zA-Z0-9_-]+)["']/g);
      if (subMatches) {
        for (const sm of subMatches) {
          iconMatches.add(sm.replace(/["']/g, ""));
        }
      }
    } else if (/^[a-zA-Z0-9_-]+$/.test(text)) {
      iconMatches.add(text);
    }
  }

  while ((m = iconPropRegex.exec(content)) !== null) {
    iconMatches.add(m[1].trim());
  }

  while ((m = iconComponentRegex.exec(content)) !== null) {
    iconMatches.add(m[1].trim());
  }
}

console.log(`Discovered ${iconMatches.size} unique icon names in codebase.`);

const unmapped = [];
for (const icon of iconMatches) {
  if (!(icon in ICON_MAP)) {
    unmapped.push(icon);
  }
}

if (unmapped.length > 0) {
  console.error(`[FAIL] The following ${unmapped.length} icons have NO mapping in ICON_MAP:`);
  console.error(unmapped);
  failed = true;
} else {
  console.log(`[PASS] All ${iconMatches.size} icons are properly mapped in ICON_MAP.`);
}

// 3. Scan for external font or stylesheet loads
console.log("\nScanning for external stylesheet or font URLs...");
const externalPatterns = [
  /fonts\.googleapis\.com/,
  /fonts\.gstatic\.com/,
  /cdn\.jsdelivr\.net/,
  /cdnjs\.cloudflare\.com/,
  /unpkg\.com/,
  /<link[^>]*rel=["']stylesheet["'][^>]*href=["']https?:\/\//i,
  /@import\s+(?:url\()?["']https?:\/\//i,
];

const forbiddenFiles = [];
for (const f of sourceFiles.concat(["next.config.ts"])) {
  if (!fs.existsSync(f)) continue;
  const content = fs.readFileSync(f, "utf8");

  for (const pattern of externalPatterns) {
    if (pattern.test(content)) {
      forbiddenFiles.push({ file: f, pattern: pattern.toString() });
      break;
    }
  }
}

if (forbiddenFiles.length > 0) {
  console.error(`[FAIL] External font/stylesheet references found:`);
  for (const item of forbiddenFiles) {
    console.error(`  - ${item.file}: matches ${item.pattern}`);
  }
  failed = true;
} else {
  console.log(`[PASS] Zero external font or stylesheet hosts found across entire codebase.`);
}

console.log("\n==================================================");
if (failed) {
  console.error(" [FAIL] Icon & external asset verification FAILED.");
  console.log("==================================================");
  process.exit(1);
} else {
  console.log(" [PASS] ALL ICON & ASSET CHECKS PASSED PERFECTLY!");
  console.log("==================================================");
  process.exit(0);
}
