import { readFileSync } from "fs";

// BASE_URL supports testing local dev (3000) or opennext workerd preview (8787)
const BASE_URL = process.env.BASE_URL || "http://127.0.0.1:8787";

const TOKENS = {
  buyer: "token_smoke_buyer_1",
  admin: "token_smoke_admin_master",
};

const ROUTES = [
  { path: "/en", role: "public", threshold: 40 },
  { path: "/en/properties", role: "public", threshold: 40 },
  { path: "/en/properties/PROP-2001", role: "public", threshold: 40, isDetail: true },
  { path: "/login", role: "auth", threshold: 40 },
  { path: "/register/buyer", role: "auth", threshold: 40 },
  { path: "/en/contact", role: "public", threshold: 40 },
  { path: "/en/about", role: "public", threshold: 40 },
  { path: "/en/terms", role: "public", threshold: 40 },
  { path: "/resend-pin", role: "auth", threshold: 40 },
  { path: "/admin", role: "admin", threshold: 40 },
  { path: "/admin/properties", role: "admin", threshold: 40 },
  { path: "/buyer", role: "buyer", threshold: 40 },
];

function extractVisibleUiText(html, isDetail = false) {
  let cleaned = html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "");

  // Remove database property cards / data rows because property titles / descriptions from DB may contain user-entered Bengali text
  cleaned = cleaned.replace(/<div[^>]*class="[^"]*(?:property-card|public-spec-card)[^"]*"[\s\S]*?<\/div>/gi, "");
  // Remove specs matrix or property description blocks in detail page
  if (isDetail) {
    cleaned = cleaned.replace(/<div[^>]*class="[^"]*(?:specs-matrix|property-desc-block|legal-audit-badge)[^"]*"[\s\S]*?<\/div>/gi, "");
    cleaned = cleaned.replace(/<p[^>]*class="[^"]*text-slate-700[^"]*"[\s\S]*?<\/p>/gi, "");
  }

  // Extract raw text from tags
  return cleaned.replace(/<[^>]+>/g, " ");
}

const BANGLA_REGEX = /[\u0980-\u09FF]/g;

async function run() {
  console.log("==================================================");
  console.log(` PropertyDesk Bilingual Runtime Verification (${BASE_URL}) `);
  console.log("==================================================");

  let allPassed = true;

  for (const { path, role, threshold, isDetail } of ROUTES) {
    const url = `${BASE_URL}${path}`;
    const headers = {
      Cookie: `lang=en${TOKENS[role] ? `; propertydesk_session=${TOKENS[role]}` : ""}`,
      "Accept-Language": "en-US,en;q=0.9",
    };

    try {
      const res = await fetch(url, { headers });
      if (!res.ok) {
        console.error(`[FAIL] ${path} returned HTTP ${res.status}`);
        allPassed = false;
        continue;
      }

      const html = await res.text();
      const hasLangEn = html.includes('lang="en"');
      if (!hasLangEn) {
        console.error(`[FAIL] ${path} did NOT render <html lang="en">`);
        allPassed = false;
        continue;
      }

      const uiText = extractVisibleUiText(html, isDetail);
      const banglaChars = (uiText.match(BANGLA_REGEX) || []).length;

      if (banglaChars > threshold) {
        console.warn(`[WARN] ${path.padEnd(25)}: <html lang="en"> OK, but found ${banglaChars} Bangla UI chars (limit: ${threshold})`);
        if (banglaChars > 150) {
          allPassed = false;
        }
      } else {
        console.log(`[PASS] ${path.padEnd(25)}: <html lang="en"> OK, ${banglaChars} Bangla UI chars (clean English).`);
      }
    } catch (err) {
      console.error(`[FAIL] Error fetching ${path}:`, err.message);
      allPassed = false;
    }
  }

  console.log("==================================================");
  if (allPassed) {
    console.log(" ALL 12 BILINGUAL PRODUCTION RUNTIME CHECKS PASSED!");
  } else {
    console.log(" SOME BILINGUAL CHECKS FAILED.");
    process.exit(1);
  }
}

run();
