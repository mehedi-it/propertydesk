import type { MetadataRoute } from "next";
import { getDb } from "@/lib/db";
import { properties } from "@/db/schema";
import { eq, isNull, and, inArray } from "drizzle-orm";
import { APP_BASE_URL } from "@/lib/seo";
import { PUBLIC_PATHS } from "@/lib/i18n/routes";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = APP_BASE_URL.replace(/\/$/, "");

  // Public static paths only (excluding private paths like post-property/post-requirement)
  const staticPaths = PUBLIC_PATHS;

  const entries: MetadataRoute.Sitemap = [];

  for (const p of staticPaths) {
    const norm = p === "/" ? "" : p;
    const bnUrl = `${baseUrl}${p}`;
    const enUrl = `${baseUrl}/en${norm}`;
    const priority = p === "/" ? 1.0 : p === "/properties" ? 0.9 : 0.7;

    // Bangla version
    entries.push({
      url: bnUrl,
      lastModified: new Date(),
      changeFrequency: p === "/" || p === "/properties" ? "daily" : "monthly",
      priority,
      alternates: {
        languages: {
          bn: bnUrl,
          en: enUrl,
        },
      },
    });

    // English version
    entries.push({
      url: enUrl,
      lastModified: new Date(),
      changeFrequency: p === "/" || p === "/properties" ? "daily" : "monthly",
      priority,
      alternates: {
        languages: {
          bn: bnUrl,
          en: enUrl,
        },
      },
    });
  }

  try {
    const db = await getDb();
    const activeProps = await db
      .select({
        display_id: properties.display_id,
        updated_at: properties.updated_at,
      })
      .from(properties)
      .where(
        and(
          inArray(properties.status, ["active", "approved"]),
          isNull(properties.deleted_at)
        )
      )
      .all();

    for (const prop of activeProps) {
      const bnUrl = `${baseUrl}/properties/${prop.display_id}`;
      const enUrl = `${baseUrl}/en/properties/${prop.display_id}`;
      const lastModified = prop.updated_at ? new Date(prop.updated_at) : new Date();

      // Bangla property page
      entries.push({
        url: bnUrl,
        lastModified,
        changeFrequency: "weekly",
        priority: 0.8,
        alternates: {
          languages: {
            bn: bnUrl,
            en: enUrl,
          },
        },
      });

      // English property page
      entries.push({
        url: enUrl,
        lastModified,
        changeFrequency: "weekly",
        priority: 0.8,
        alternates: {
          languages: {
            bn: bnUrl,
            en: enUrl,
          },
        },
      });
    }
  } catch (err) {
    console.warn("[sitemap] Failed to fetch active properties:", err);
  }

  return entries;
}
