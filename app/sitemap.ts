import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { localizedPath, publicPaths, siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = siteUrl();

  return publicPaths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: `${site}${localizedPath(locale, path)}`,
      changeFrequency: path === "" ? "weekly" : "monthly",
      priority: path === "" ? 1 : path.startsWith("/services/") ? 0.8 : 0.7,
      alternates: {
        languages: {
          "en-US": `${site}${localizedPath("en", path)}`,
          "es-EC": `${site}${localizedPath("es", path)}`,
          "x-default": `${site}${localizedPath("en", path)}`,
        },
      },
    })),
  );
}
