#!/usr/bin/env node

/**
 * PropertyDesk Rule Verification Script: BD Mobile and PIN Validators
 * Tests lib/validators/phone.ts and lib/validators/pin.ts
 * Plain Node, no network requests.
 */

import { normalizeBdMobile, isValidBdMobile } from "../lib/validators/phone.ts";
import { isValidPin, normalizePin } from "../lib/validators/pin.ts";

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;

function assert(condition, message) {
  totalTests++;
  if (condition) {
    passedTests++;
    console.log(`  [PASS] ${message}`);
  } else {
    failedTests++;
    console.error(`  [FAIL] ${message}`);
  }
}

console.log("==================================================");
console.log(" PropertyDesk Mobile & PIN Validator Test Suite       ");
console.log("==================================================");

// ----------------------------------------------------------------------------
// 1. Mobile Number Validator Tests (>= 12 cases)
// ----------------------------------------------------------------------------
console.log("\n--- Testing normalizeBdMobile & isValidBdMobile ---");

const mobileCases = [
  // Valid cases
  { input: "01512345678", expected: "+8801512345678", desc: "Valid 11-digit 015... number" },
  { input: "1712345678", expected: "+8801712345678", desc: "Valid 10-digit 17... (without leading 0)" },
  { input: "+8801712345678", expected: "+8801712345678", desc: "Valid full +880 form" },
  { input: "8801812345678", expected: "+8801812345678", desc: "Valid 88018... form (without leading +)" },
  { input: "01912345678", expected: "+8801912345678", desc: "Valid 019 Banglalink number" },
  { input: "01312345678", expected: "+8801312345678", desc: "Valid 013 Grameenphone number" },
  { input: "01412345678", expected: "+8801412345678", desc: "Valid 014 Banglalink number" },
  { input: "01612345678", expected: "+8801612345678", desc: "Valid 016 Airtel number" },
  { input: "017-123-45678", expected: "+8801712345678", desc: "Valid number with dashes" },
  { input: " 018 9999 8888 ", expected: "+8801899998888", desc: "Valid number with spaces" },
  { input: "+880 1712-345678", expected: "+8801712345678", desc: "Valid +880 with spaces and dashes" },
  { input: "1912345678", expected: "+8801912345678", desc: "Valid 10-digit 19..." },

  // Invalid cases
  { input: "01212345678", expected: null, desc: "Invalid operator prefix 012" },
  { input: "0171234567", expected: null, desc: "Invalid 10 digits starting with 0 (too short)" },
  { input: "017123456789", expected: null, desc: "Invalid 12 digits (too long)" },
  { input: "0171234567a", expected: null, desc: "Invalid contains letter 'a'" },
  { input: "+919876543210", expected: null, desc: "Invalid foreign Indian (+91) number" },
  { input: "1234567890", expected: null, desc: "Invalid 10 digits starting with 12 (not in 1[3-9])" },
  { input: "+8800171234567", expected: null, desc: "Invalid double leading 0 (+8800...)" },
  { input: "017", expected: null, desc: "Invalid short string" },
  { input: "", expected: null, desc: "Invalid empty string" },
  { input: null, expected: null, desc: "Invalid null input" },
];

for (const tc of mobileCases) {
  const result = normalizeBdMobile(tc.input);
  const isValid = isValidBdMobile(tc.input);
  const shouldBeValid = tc.expected !== null;

  assert(
    result === tc.expected && isValid === shouldBeValid,
    `${tc.desc}: input="${tc.input}" -> got "${result}", expected "${tc.expected}"`
  );
}

// ----------------------------------------------------------------------------
// 2. PIN Validator Tests (>= 12 cases)
// ----------------------------------------------------------------------------
console.log("\n--- Testing isValidPin & normalizePin ---");

const pinCases = [
  // Valid cases
  { pin: "ABC123", expected: true, desc: "Valid uppercase letters and digits" },
  { pin: "A1B@9#", expected: true, desc: "Valid letters, digits, and symbols (@, #)" },
  { pin: "987654", expected: true, desc: "Valid 6-digit pure numeric PIN" },
  { pin: "ABCDEF", expected: true, desc: "Valid 6-letter pure alphabet PIN" },
  { pin: "@#$123", expected: true, desc: "Valid special symbols (@, #, $) and digits" },
  { pin: "A@B#C$", expected: true, desc: "Valid alternating letters and symbols" },
  { pin: "XYZ99@", expected: true, desc: "Valid ending with @" },
  { pin: "K8#M2$", expected: true, desc: "Valid complex mixed PIN" },
  { pin: "000000", expected: true, desc: "Valid all zeros" },
  { pin: "$$$$$$", expected: true, desc: "Valid all dollar signs" },
  { pin: "@@@@@@", expected: true, desc: "Valid all at signs" },
  { pin: "######", expected: true, desc: "Valid all hash signs" },

  // Invalid cases
  { pin: "abc123", expected: false, desc: "Invalid lowercase letters" },
  { pin: "12345", expected: false, desc: "Invalid 5 characters (too short)" },
  { pin: "1234567", expected: false, desc: "Invalid 7 characters (too long)" },
  { pin: "AB%123", expected: false, desc: "Invalid symbol % (not in allowed set)" },
  { pin: "AB*123", expected: false, desc: "Invalid symbol * (not in allowed set)" },
  { pin: "AB 123", expected: false, desc: "Invalid space character in PIN" },
  { pin: "ABC!23", expected: false, desc: "Invalid symbol ! (not in allowed set)" },
  { pin: "A_B-C9", expected: false, desc: "Invalid symbols _ and - in PIN" },
  { pin: "1234", expected: false, desc: "Invalid 4 characters" },
  { pin: "ABCDEFGH", expected: false, desc: "Invalid 8 characters" },
  { pin: "", expected: false, desc: "Invalid empty string" },
  { pin: null, expected: false, desc: "Invalid null input" },
];

for (const tc of pinCases) {
  const result = isValidPin(tc.pin);
  assert(
    result === tc.expected,
    `${tc.desc}: pin="${tc.pin}" -> isValid=${result}, expected=${tc.expected}`
  );
}

// Test normalizePin auto-uppercasing
console.log("\n--- Testing normalizePin ---");
assert(normalizePin("abc123") === "ABC123", "normalizePin converts lowercase 'abc123' to 'ABC123'");
assert(normalizePin(" a1b@9# ") === "A1B@9#", "normalizePin trims and uppercases ' a1b@9# '");
assert(isValidPin(normalizePin("abc123")) === true, "isValidPin(normalizePin('abc123')) becomes valid");

console.log("\n==================================================");
console.log(` SUMMARY: ${passedTests}/${totalTests} tests passed (${failedTests} failed).`);
console.log("==================================================");

if (failedTests > 0) {
  process.exit(1);
} else {
  process.exit(0);
}

