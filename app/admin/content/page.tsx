import { getLang, getT } from "@/lib/i18n/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth";
import { CONTENT_REGISTRY } from "@/lib/content/registry";
import { getContent } from "@/lib/content/service";
import { ContentEditorClient } from "./content-editor-client";

export const dynamic = "force-dynamic";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; key?: string; lang?: string }>;
}) {
  const t = await getT();
  const lang = await getLang();
  await requireRole("admin");
  const params = await searchParams;
  const initialPage = params.page || "home";
  const initialKey = params.key;
  const initialLang = (params.lang === "en" ? "en" : "bn") as "bn" | "en";

  // Pre-load all content for the registry
  const values: Record<string, string> = {};
  await Promise.all(
    Object.keys(CONTENT_REGISTRY).map(async (k) => {
      values[k] = await getContent(k, initialLang);
    })
  );

  return (
    <DashboardShell role="admin" title={t("pages.admin_content.title_1")}>
      <div className="w-full bg-surface min-h-screen px-margin-mobile lg:px-margin py-space-md">
        <ContentEditorClient
          initialValues={values}
          initialPage={initialPage}
          initialKey={initialKey}
          initialLang={initialLang}
        />
      </div>
    </DashboardShell>
  );
}
