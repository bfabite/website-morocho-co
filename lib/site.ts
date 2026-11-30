export function siteUrl() {
  return (
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://bfabite.github.io/website-morocho-co"
  ).replace(/\/$/, "");
}

export function localizedPath(locale: string, path = "") {
  const suffix = path === "" || path === "/" ? "/" : path.endsWith("/") ? path : `${path}/`;
  return `/${locale}${suffix === "/" ? "/" : suffix}`;
}

export const services = [
  { slug: "wood-framing", image: "/images/wood-framing.jpg" },
  { slug: "construction-management", image: "/images/management.jpg" },
  { slug: "roofing-remodeling", image: "/images/roofing.jpg" },
  { slug: "emergency-repairs", image: "/images/repairs.jpg" },
] as const;

export type ServiceSlug = (typeof services)[number]["slug"];

export function isServiceSlug(value: string): value is ServiceSlug {
  return services.some((service) => service.slug === value);
}

export const publicPaths = [
  "",
  "/services",
  ...services.map((service) => `/services/${service.slug}`),
  "/about",
  "/contact",
  "/estimate",
];

export const contacts = {
  email: "hello@morochoconstruction.com",
  phones: [
    {
      id: "connecticut",
      tel: "+12035550148",
      display: "+1 (203) 555-0148",
    },
    {
      id: "ecuador",
      tel: "+593995550148",
      display: "+593 99 555 0148",
    },
  ],
} as const;
