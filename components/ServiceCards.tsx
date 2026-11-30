import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { services } from "@/lib/site";

export async function ServiceCards({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const t = await getTranslations("Services.items");
  const titleClass = tone === "dark" ? "text-paper" : "text-ink";

  return (
    <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {services.map((service) => (
        <li key={service.slug}>
          <Link href={`/services/${service.slug}`} className="group block">
            <div className="relative aspect-[4/3] overflow-hidden bg-navy">
              <Image
                src={service.image}
                alt={t(`${service.slug}.imageAlt`)}
                fill
                sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <h3 className={`mt-3 text-lg leading-snug ${titleClass}`}>
              {t(`${service.slug}.title`)}
            </h3>
            {tone === "light" ? (
              <p className="mt-2 text-sm leading-6 text-ink/75">
                {t(`${service.slug}.summary`)}
              </p>
            ) : null}
          </Link>
        </li>
      ))}
    </ul>
  );
}
