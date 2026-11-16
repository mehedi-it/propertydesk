#!/usr/bin/env node

/**
 * PropertyDesk i18n Verification Script
 * 
 * Verifies:
 * 1. messages/bn.json and messages/en.json have 100% key parity.
 * 2. No empty values in either file.
 * 3. Zero Bangla characters in messages/en.json.
 */

import fs from "fs";
import path from "path";

console.log("==================================================");
console.log(" PropertyDesk i18n Parity & Integrity Verification    ");
console.log("==================================================\n");

const bnPath = path.resolve("messages/bn.json");
const enPath = path.resolve("messages/en.json");

if (!fs.existsSync(bnPath)) {
  console.error("[FAIL] Missing messages/bn.json!");
  process.exit(1);
}
if (!fs.existsSync(enPath)) {
  console.error("[FAIL] Missing messages/en.json!");
  process.exit(1);
}

const bn = JSON.parse(fs.readFileSync(bnPath, "utf8"));
const en = JSON.parse(fs.readFileSync(enPath, "utf8"));

let failed = false;

// 1. Flatten keys helper
function flattenKeys(obj, prefix = "") {
  const result = new Map();
  for (const [k, v] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}.${k}` : k;
    if (typeof v === "object" && v !== null && !Array.isArray(v)) {
      const child = flattenKeys(v, fullKey);
      for (const [ck, cv] of child) {
        result.set(ck, cv);
      }
    } else {
      result.set(fullKey, v);
    }
  }
  return result;
}

const bnMap = flattenKeys(bn);
const enMap = flattenKeys(en);

console.log(`Total keys in bn.json: ${bnMap.size}`);
console.log(`Total keys in en.json: ${enMap.size}`);

// Check key difference
const missingInEn = [];
const missingInBn = [];

for (const key of bnMap.keys()) {
  if (!enMap.has(key)) {
    missingInEn.push(key);
  }
}

for (const key of enMap.keys()) {
  if (!bnMap.has(key)) {
    missingInBn.push(key);
  }
}

if (missingInEn.length > 0) {
  console.error(`[FAIL] ${missingInEn.length} keys present in bn.json but missing in en.json:`);
  console.error(missingInEn.slice(0, 10));
  failed = true;
}

if (missingInBn.length > 0) {
  console.error(`[FAIL] ${missingInBn.length} keys present in en.json but missing in bn.json:`);
  console.error(missingInBn.slice(0, 10));
  failed = true;
}

if (missingInEn.length === 0 && missingInBn.length === 0) {
  console.log(`[PASS] 100% Key parity verified across all ${bnMap.size} keys.`);
}

// 2. Check for empty values
let emptyBn = 0;
let emptyEn = 0;

for (const [k, v] of bnMap.entries()) {
  if (typeof v !== "string" || !v.trim()) {
    emptyBn++;
  }
}

for (const [k, v] of enMap.entries()) {
  if (typeof v !== "string" || !v.trim()) {
    emptyEn++;
  }
}

if (emptyBn > 0 || emptyEn > 0) {
  console.error(`[FAIL] Empty values found: bn=${emptyBn}, en=${emptyEn}`);
  failed = true;
} else {
  console.log(`[PASS] Zero empty values in both bn.json and en.json.`);
}

// 3. Check for Bangla characters in en.json
const BANGLA_REGEX = /[\u0980-\u09FF]/;
const banglaInEn = [];

for (const [k, v] of enMap.entries()) {
  if (typeof v === "string" && BANGLA_REGEX.test(v)) {
    banglaInEn.push({ key: k, value: v });
  }
}

if (banglaInEn.length > 0) {
  console.error(`[FAIL] ${banglaInEn.length} Bangla strings found in en.json:`);
  for (const item of banglaInEn.slice(0, 10)) {
    console.error(`  - ${item.key}: "${item.value}"`);
  }
  failed = true;
} else {
  console.log(`[PASS] Zero Bangla characters found in messages/en.json.`);
}

console.log("\n==================================================");
if (failed) {
  console.error(" [FAIL] i18n Verification FAILED.");
  console.log("==================================================");
  process.exit(1);
} else {
  console.log(" [PASS] ALL i18n CHECKS PASSED PERFECTLY!");
  console.log("==================================================");
  process.exit(0);
}

