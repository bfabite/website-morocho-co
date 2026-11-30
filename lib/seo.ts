import type { Metadata } from "next";
import { localizedPath, siteUrl } from "./site";

export function pageMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: string;
  path: string;
  title: string;
  description: string;
}): Metadata {
  const site = siteUrl();
  const canonical = `${site}${localizedPath(locale, path)}`;

  return {
    title: { absolute: `${title} | Morocho Construction` },
    description,
    alternates: {
      canonical,
      languages: {
        "en-US": `${site}${localizedPath("en", path)}`,
        "es-EC": `${site}${localizedPath("es", path)}`,
        "x-default": `${site}${localizedPath("en", path)}`,
      },
    },
    openGraph: {
      title: `${title} | Morocho Construction`,
      description,
      url: canonical,
      siteName: "Morocho Construction",
      locale: locale === "es" ? "es_EC" : "en_US",
      alternateLocale: locale === "es" ? ["en_US"] : ["es_EC"],
      type: "website",
      images: [
        {
          url: `${site}/images/hero.jpg`,
          width: 1083,
          height: 546,
          alt:
            locale === "es"
              ? "Casa con estructura de madera en construcción"
              : "Wood-framed house under construction",
        },
      ],
    },
  };
}
