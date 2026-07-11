import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth";
import { getAllSettings } from "@/lib/settings";
import { getContentSettings } from "@/lib/content-settings";
import { getDb } from "@/lib/db";
import { categories, areas } from "@/db/schema";
import { isNull, desc } from "drizzle-orm";
import { SettingsClient } from "./settings-client";

export const dynamic = "force-dynamic";

export default async function Page() {
  await requireRole("admin");
  const db = await getDb();

  const [settings, contentSettings, categoriesList, areasList] = await Promise.all([
    getAllSettings(),
    getContentSettings(),
    db.select().from(categories).where(isNull(categories.deleted_at)),
    db.select().from(areas).where(isNull(areas.deleted_at)),
  ]);

  return (
    <DashboardShell role="admin" title="System Settings">
      <div className="w-full bg-surface min-h-screen px-space-lg py-space-md">
        <SettingsClient
          settings={settings}
          contentSettings={contentSettings}
          categoriesList={categoriesList}
          areasList={areasList}
        />
      </div>
    </DashboardShell>
  );
}
