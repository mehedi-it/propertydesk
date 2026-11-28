import fs from "fs";
import path from "path";
import ts from "typescript";

const BANGLA_REGEX = /[\u0980-\u09FF]/;

const TARGET_DIRS = [
  "app/buyer",
  "app/seller",
  "app/agent",
  "app/developer",
  "app/admin",
  "app/post-property",
  "app/post-requirement",
  "app/developers",
];

function walk(dir, fileList = []) {
  if (!fs.existsSync(dir)) return fileList;
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const full = path.join(dir, file);
    if (["node_modules", ".git", ".next", ".open-next"].includes(file)) continue;
    const stat = fs.statSync(full);
    if (stat.isDirectory()) walk(full, fileList);
    else if (/\.(tsx|ts)$/.test(file)) fileList.push(full);
  }
  return fileList;
}

const allFiles = TARGET_DIRS.flatMap(d => walk(d));
console.log(`Total files to analyze: ${allFiles.length}`);

// Load messages/bn.json and messages/en.json
const bn = JSON.parse(fs.readFileSync("messages/bn.json", "utf8"));
const en = JSON.parse(fs.readFileSync("messages/en.json", "utf8"));

const textToKey = new Map();
function index(obj, prefix = "") {
  for (const [k, v] of Object.entries(obj)) {
    const full = prefix ? prefix + "." + k : k;
    if (typeof v === "string") {
      textToKey.set(v.trim(), full);
    } else if (typeof v === "object" && v !== null) {
      index(v, full);
    }
  }
}
index(bn);
console.log(`Total indexed strings in bn.json: ${textToKey.size}`);

let totalBanglaStrings = 0;
let matchedStrings = 0;
const unmatched = new Set();

for (const file of allFiles) {
  const code = fs.readFileSync(file, "utf8");
  const sf = ts.createSourceFile(file, code, ts.ScriptTarget.Latest, true);

  function visit(node) {
    if (ts.isJsxText(node)) {
      const text = node.text.trim();
      if (text && BANGLA_REGEX.test(text)) {
        totalBanglaStrings++;
        if (textToKey.has(text)) {
          matchedStrings++;
        } else {
          unmatched.add(text);
        }
      }
    } else if (ts.isJsxAttribute(node)) {
      if (node.initializer && ts.isStringLiteral(node.initializer)) {
        const text = node.initializer.text.trim();
        if (text && BANGLA_REGEX.test(text)) {
          totalBanglaStrings++;
          if (textToKey.has(text)) {
            matchedStrings++;
          } else {
            unmatched.add(text);
          }
        }
      }
    } else if (ts.isStringLiteral(node)) {
      const text = node.text.trim();
      if (text && BANGLA_REGEX.test(text)) {
        // Only if parent is inside JSX
        let p = node.parent;
        let isInsideJsx = false;
        while (p) {
          if (ts.isJsxElement(p) || ts.isJsxFragment(p) || ts.isJsxAttribute(p)) {
            isInsideJsx = true;
            break;
          }
          p = p.parent;
        }
        if (isInsideJsx) {
          totalBanglaStrings++;
          if (textToKey.has(text)) {
            matchedStrings++;
          } else {
            unmatched.add(text);
          }
        }
      }
    }
    ts.forEachChild(node, visit);
  }

  visit(sf);
}

console.log(`Total Bangla occurrences in target files: ${totalBanglaStrings}`);
console.log(`Already matched in messages/bn.json: ${matchedStrings} (${Math.round(matchedStrings / totalBanglaStrings * 100)}%)`);
console.log(`Unmatched unique strings: ${unmatched.size}`);
console.log("Samples of unmatched strings:", Array.from(unmatched).slice(0, 10));

