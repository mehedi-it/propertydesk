import { chromium } from "playwright";

async function main() {
  const browser = await chromium.launch({ headless: true, channel: "msedge" });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  const roles = [
    { role: "seller", phone: "01711000002", pin: "SELLR1", expectedUrl: "/seller" },
    { role: "buyer", phone: "01711000001", pin: "BUYER1", expectedUrl: "/buyer" },
    { role: "agent", phone: "01711000003", pin: "AGENT1", expectedUrl: "/agent" },
    { role: "developer", phone: "01711000004", pin: "DEVLP1", expectedUrl: "/developer" },
  ];

  for (const r of roles) {
    console.log(`Testing login for ${r.role}...`);
    await page.goto("http://localhost:3000/login");
    await page.fill('input[type="tel"]', r.phone);
    await page.fill('input[type="password"]', r.pin);
    await page.click('button[type="submit"]');
    
    await page.waitForURL(`**${r.expectedUrl}`, { timeout: 10000 });
    console.log(`  Successfully redirected to ${page.url()}`);

    const aside = await page.waitForSelector("aside", { timeout: 10000 });
    if (aside) {
      await aside.screenshot({ path: `public/test-screenshots/${r.role}-sidebar.png` });
      console.log(`  Saved ${r.role}-sidebar.png`);
    } else {
      console.error(`  Aside not found for ${r.role}!`);
    }
  }

  await browser.close();
}

main().catch(console.error);
