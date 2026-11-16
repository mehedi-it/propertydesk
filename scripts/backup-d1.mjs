#!/usr/bin/env node

/**
 * PropertyDesk Read-Only Remote D1 Database Backup Script
 * 
 * NOTE: Per project guidelines, this is the ONLY script authorized to run `wrangler d1 export --remote`.
 * It is strictly read-only and dumps remote D1 data into an encrypted/local SQL file.
 */

import { execSync } from "child_process";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const backupDir = path.join(rootDir, "backups");

if (!fs.existsSync(backupDir)) {
  fs.mkdirSync(backupDir, { recursive: true });
}

const now = new Date();
const dateStr = now.toISOString().replace(/T/, "_").replace(/:/g, "-").split(".")[0];
const outputFile = path.join(backupDir, `propertydesk-${dateStr}.sql`);

console.log("==================================================");
console.log(" PropertyDesk Remote D1 Database Backup Engine        ");
console.log("==================================================");
console.log(`Target Output: ${outputFile}`);
console.log("Executing read-only export from Cloudflare D1...");

try {
  const npxCmd = process.platform === "win32" ? "npx.cmd" : "npx";
  const cmd = `${npxCmd} wrangler d1 export DB --remote --output="${outputFile}"`;
  
  execSync(cmd, { stdio: "inherit", cwd: rootDir });
  
  if (fs.existsSync(outputFile)) {
    const stats = fs.statSync(outputFile);
    console.log(`\n[SUCCESS] Backup completed successfully! (${Math.round(stats.size / 1024)} KB)`);
  } else {
    console.warn("\n[WARNING] Backup command completed, please verify the backup file.");
  }
} catch (error) {
  console.error("\n[ERROR] Database export failed:", error.message);
  process.exit(1);
}

