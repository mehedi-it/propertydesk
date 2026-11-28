#!/usr/bin/env node

/**
 * PropertyDesk TypeScript AST-based i18n Extractor
 * 
 * Scans app/ and components/ for hard-coded Bangla strings using the TypeScript compiler API:
 * - JSX Text nodes containing Bangla characters
 * - JSX Attributes (placeholder, title, alt, aria-label, label, value) containing Bangla
 * - Object literals with label/title/description containing Bangla
 * 
 * Generates stable keys and writes them to messages/bn.json.
 */

import fs from "fs";
import path from "path";
import ts from "typescript";

console.log("==================================================");
console.log(" PropertyDesk TypeScript i18n Extractor              ");
console.log("==================================================\n");

const BANGLA_REGEX = /[\u0980-\u09FF]/;

const TARGET_ATTRS = new Set([
  "placeholder",
  "title",
  "alt",
  "aria-label",
  "label",
  "value",
  "actionText",
  "description",
  "errorMessage",
  "helperText",
]);

function walk(dir, fileList = []) {
  if (!fs.existsSync(dir)) return fileList;
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const full = path.join(dir, file);
    if (["node_modules", ".git", ".next", ".open-next", "backups"].includes(file)) continue;
    const stat = fs.statSync(full);
    if (stat.isDirectory()) walk(full, fileList);
    else if (/\.(tsx|ts)$/.test(file)) {
      if (!full.includes("registry.ts") && !full.includes("schema.ts")) {
        fileList.push(full);
      }
    }
  }
  return fileList;
}

const files = walk("app").concat(walk("components"));
console.log(`Analyzing ${files.length} TypeScript / TSX source files...`);

// Load existing bn.json
const bnPath = path.resolve("messages/bn.json");
let bnData = {};
if (fs.existsSync(bnPath)) {
  try {
    bnData = JSON.parse(fs.readFileSync(bnPath, "utf8"));
  } catch (err) {
    console.error("Failed to parse existing messages/bn.json:", err.message);
  }
}

// Flat lookup map of existing text -> key
const textToKey = new Map();
function indexExisting(obj, prefix = "") {
  for (const [k, v] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}.${k}` : k;
    if (typeof v === "string") {
      textToKey.set(v.trim(), fullKey);
    } else if (typeof v === "object" && v !== null) {
      indexExisting(v, fullKey);
    }
  }
}
indexExisting(bnData);

console.log(`Indexed ${textToKey.size} existing translated strings in bn.json.`);

// Ensure pages bucket exists in bnData
if (!bnData.pages) {
  bnData.pages = {};
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "_")
    .slice(0, 30);
}

function getPageSectionKey(filePath) {
  const norm = filePath.replace(/\\/g, "/");
  let section = "common";
  if (norm.startsWith("app/")) {
    const parts = norm.replace("app/", "").replace(/\/(page|layout|client|route)\.tsx?$/, "").split("/");
    section = parts.filter(Boolean).join("_") || "home";
  } else if (norm.startsWith("components/")) {
    const parts = norm.replace("components/", "").replace(/\.tsx?$/, "").split("/");
    section = "comp_" + parts.filter(Boolean).join("_");
  }
  return section.replace(/[^a-zA-Z0-9_]/g, "_");
}

let extractedCount = 0;
let newCount = 0;
const unrewritten = [];

for (const f of files) {
  const code = fs.readFileSync(f, "utf8");
  if (!BANGLA_REGEX.test(code)) continue;

  const sourceFile = ts.createSourceFile(
    f,
    code,
    ts.ScriptTarget.Latest,
    true,
    f.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS
  );

  const section = getPageSectionKey(f);
  if (!bnData.pages[section]) {
    bnData.pages[section] = {};
  }

  function visit(node) {
    // 1. JSX Text
    if (ts.isJsxText(node)) {
      const text = node.getText(sourceFile).trim();
      if (text && BANGLA_REGEX.test(text)) {
        extractedCount++;
        if (!textToKey.has(text)) {
          const keyName = `txt_${slugify(text) || Object.keys(bnData.pages[section]).length + 1}`;
          bnData.pages[section][keyName] = text;
          textToKey.set(text, `pages.${section}.${keyName}`);
          newCount++;
        }
      }
    }

    // 2. JSX Attribute (strings in props)
    if (ts.isJsxAttribute(node)) {
      const attrName = node.name.getText(sourceFile);
      if (TARGET_ATTRS.has(attrName) && node.initializer && ts.isStringLiteral(node.initializer)) {
        const text = node.initializer.text.trim();
        if (text && BANGLA_REGEX.test(text)) {
          extractedCount++;
          if (!textToKey.has(text)) {
            const keyName = `${attrName}_${slugify(text) || Object.keys(bnData.pages[section]).length + 1}`;
            bnData.pages[section][keyName] = text;
            textToKey.set(text, `pages.${section}.${keyName}`);
            newCount++;
          }
        }
      }
    }

    // 3. String literal in object properties (e.g. label: "...")
    if (ts.isPropertyAssignment(node)) {
      const propName = node.name.getText(sourceFile);
      if (["label", "title", "description", "placeholder", "helperText", "name"].includes(propName) && ts.isStringLiteral(node.initializer)) {
        const text = node.initializer.text.trim();
        if (text && BANGLA_REGEX.test(text)) {
          extractedCount++;
          if (!textToKey.has(text)) {
            const keyName = `${propName}_${slugify(text) || Object.keys(bnData.pages[section]).length + 1}`;
            bnData.pages[section][keyName] = text;
            textToKey.set(text, `pages.${section}.${keyName}`);
            newCount++;
          }
        }
      }
    }

    ts.forEachChild(node, visit);
  }

  visit(sourceFile);
}

// Write back updated bn.json
fs.writeFileSync(bnPath, JSON.stringify(bnData, null, 2), "utf8");

console.log(`\nExtraction Results:`);
console.log(`- Total Bangla strings encountered: ${extractedCount}`);
console.log(`- New strings added to messages/bn.json: ${newCount}`);
console.log(`- Total translated strings in bn.json: ${textToKey.size + newCount}`);

if (unrewritten.length > 0) {
  console.log(`\nStrings that require manual inspection (${unrewritten.length}):`);
  for (const item of unrewritten.slice(0, 10)) {
    console.log(`  - [${item.file}] ${item.text}`);
  }
} else {
  console.log(`[PASS] All extracted strings processed into messages/bn.json.`);
}

