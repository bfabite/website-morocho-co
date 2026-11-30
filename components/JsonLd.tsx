import { contacts, localizedPath, services, siteUrl } from "@/lib/site";

const offers = {
  en: [
    "Wood framing",
    "Design and construction management",
    "Roofing, remodeling, and restoration",
    "Emergency repairs",
  ],
  es: [
    "Estructura de madera",
    "Diseño y dirección de obra",
    "Techos, remodelación y restauración",
    "Reparaciones de emergencia",
  ],
} as const;

export function JsonLd({ locale }: { locale: "en" | "es" }) {
  const site = siteUrl();
  const data = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: "Morocho Construction",
    url: `${site}${localizedPath(locale)}`,
    image: `${site}/brand/logo-full.png`,
    email: contacts.email,
    telephone: contacts.phones[0].display,
    description:
      locale === "es"
        ? "Construcción, restauración, estructuras de madera, techos y reparaciones en Ecuador y Connecticut."
        : "Wood framing, construction management, roofing, remodeling, restoration, and emergency repairs in Connecticut and Ecuador.",
    knowsLanguage: ["en", "es"],
    areaServed: [
      {
        "@type": "AdministrativeArea",
        name: "Connecticut",
        containedInPlace: { "@type": "Country", name: "United States" },
      },
      { "@type": "Country", name: "Ecuador" },
    ],
    makesOffer: services.map((service, index) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: offers[locale][index],
        url: `${site}${localizedPath(locale, `/services/${service.slug}`)}`,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
