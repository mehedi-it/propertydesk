#!/usr/bin/env node

/**
 * PropertyDesk Key Verification Script
 * 
 * Verifies:
 * 1. Every key used via t("...") / getContent("...") in app, components, lib exists in:
 *    - messages/bn.json AND messages/en.json (for t keys)
 *    - lib/content/registry.ts (for getContent keys)
 * 2. messages/bn.json and messages/en.json have 100% identical key sets.
 * 3. Exits 1 if any missing key is found.
 */

import fs from "fs";
import path from "path";
import { CONTENT_REGISTRY } from "../lib/content/registry.ts";

console.log("==================================================");
console.log(" PropertyDesk Translation & Content Key Integrity Check");
console.log("==================================================\n");

const bnPath = path.resolve("messages/bn.json");
const enPath = path.resolve("messages/en.json");

if (!fs.existsSync(bnPath) || !fs.existsSync(enPath)) {
  console.error("[FAIL] Missing messages/bn.json or messages/en.json");
  process.exit(1);
}

const bnJson = JSON.parse(fs.readFileSync(bnPath, "utf8"));
const enJson = JSON.parse(fs.readFileSync(enPath, "utf8"));

function flattenKeys(obj, prefix = "") {
  const result = new Set();
  for (const [k, v] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}.${k}` : k;
    if (typeof v === "object" && v !== null && !Array.isArray(v)) {
      const child = flattenKeys(v, fullKey);
      for (const ck of child) result.add(ck);
    } else {
      result.add(fullKey);
    }
  }
  return result;
}

const bnKeys = flattenKeys(bnJson);
const enKeys = flattenKeys(enJson);

// 1. Verify bn.json and en.json key parity
let parityFailed = false;
const missingInEn = [];
const missingInBn = [];

for (const k of bnKeys) {
  if (!enKeys.has(k)) missingInEn.push(k);
}
for (const k of enKeys) {
  if (!bnKeys.has(k)) missingInBn.push(k);
}

if (missingInEn.length > 0) {
  console.error(`[FAIL] ${missingInEn.length} keys in bn.json are missing from en.json!`);
  console.error(missingInEn.slice(0, 10));
  parityFailed = true;
}
if (missingInBn.length > 0) {
  console.error(`[FAIL] ${missingInBn.length} keys in en.json are missing from bn.json!`);
  console.error(missingInBn.slice(0, 10));
  parityFailed = true;
}

if (!parityFailed) {
  console.log(`[PASS] bn.json and en.json have identical key sets (${bnKeys.size} keys).`);
}

// 2. Scan app, components, lib for t("...") and getContent("...")
function walk(dir, fileList = []) {
  if (!fs.existsSync(dir)) return fileList;
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const full = path.join(dir, file);
    if (["node_modules", ".git", ".next", ".open-next", "backups"].includes(file)) continue;
    const stat = fs.statSync(full);
    if (stat.isDirectory()) walk(full, fileList);
    else if (/\.(tsx|ts|jsx|js)$/.test(file)) fileList.push(full);
  }
  return fileList;
}

const sourceFiles = walk("app").concat(walk("components")).concat(walk("lib"));

const tRegex = /\bt\(\s*["']([a-zA-Z0-9_.-]+)["']/g;
const getContentRegex = /\bgetContent\(\s*["']([a-zA-Z0-9_.-]+)["']/g;

const missingTKeysByFile = new Map();
const missingContentKeysByFile = new Map();

for (const filePath of sourceFiles) {
  // Skip messages and registry definitions themselves
  if (filePath.includes("messages") || filePath.includes("lib\\content\\registry.ts") || filePath.includes("lib/content/registry.ts")) {
    continue;
  }

  const content = fs.readFileSync(filePath, "utf8");
  let m;

  // Scan t("...")
  while ((m = tRegex.exec(content)) !== null) {
    const key = m[1];
    if (!bnKeys.has(key)) {
      if (!missingTKeysByFile.has(filePath)) missingTKeysByFile.set(filePath, new Set());
      missingTKeysByFile.get(filePath).add(key);
    }
  }

  // Scan getContent("...")
  while ((m = getContentRegex.exec(content)) !== null) {
    const key = m[1];
    if (!CONTENT_REGISTRY[key]) {
      if (!missingContentKeysByFile.has(filePath)) missingContentKeysByFile.set(filePath, new Set());
      missingContentKeysByFile.get(filePath).add(key);
    }
  }
}

let keyCheckFailed = parityFailed;

if (missingTKeysByFile.size > 0) {
  console.error(`\n[FAIL] Found missing t() translation keys in ${missingTKeysByFile.size} files:`);
  for (const [file, keys] of missingTKeysByFile.entries()) {
    console.error(`  - ${file}: ${Array.from(keys).join(", ")}`);
  }
  keyCheckFailed = true;
} else {
  console.log("[PASS] All t() translation keys exist in messages/bn.json and messages/en.json.");
}

if (missingContentKeysByFile.size > 0) {
  console.error(`\n[FAIL] Found missing getContent() keys in ${missingContentKeysByFile.size} files:`);
  for (const [file, keys] of missingContentKeysByFile.entries()) {
    console.error(`  - ${file}: ${Array.from(keys).join(", ")}`);
  }
  keyCheckFailed = true;
} else {
  console.log("[PASS] All getContent() keys exist in lib/content/registry.ts.");
}

if (keyCheckFailed) {
  console.error("\n[FAIL] Key verification failed. Fix the issues above.");
  process.exit(1);
} else {
  console.log("\n==================================================");
  console.log(" [PASS] ALL KEY INTEGRITY CHECKS PASSED!");
  console.log("==================================================");
  process.exit(0);
}

