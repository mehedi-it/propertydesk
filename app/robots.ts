import type { MetadataRoute } from "next";
import { APP_BASE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = APP_BASE_URL.replace(/\/$/, "");

  const privatePrefixes = [
    "admin",
    "buyer",
    "seller",
    "agent",
    "developer",
    "api",
    "login",
    "register",
    "change-pin",
    "resend-pin",
    "account-status",
    "post",
    "post-property",
    "post-requirement",
    "ui-states",
  ];

  const disallowList: string[] = [];
  for (const p of privatePrefixes) {
    disallowList.push(`/${p}`);
    disallowList.push(`/${p}/*`);
    disallowList.push(`/en/${p}`);
    disallowList.push(`/en/${p}/*`);
  }

  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/en", "/en/*"],
      disallow: disallowList,
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
