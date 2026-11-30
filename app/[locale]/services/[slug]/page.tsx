import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CtaBand } from "@/components/CtaBand";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { isServiceSlug, services, type ServiceSlug } from "@/lib/site";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    services.map((service) => ({ locale, slug: service.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isServiceSlug(slug)) return {};
  const t = await getTranslations({ locale, namespace: `Meta.${slug}` });
  return pageMetadata({
    locale,
    path: `/services/${slug}`,
    title: t("title"),
    description: t("description"),
  });
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isServiceSlug(slug)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations("Services");
  const paragraphs = t.raw(`items.${slug}.paragraphs`) as string[];
  const service = services.find((item) => item.slug === slug);
  const others = services.filter((item) => item.slug !== slug);

  return (
    <>
      <article>
        <header className="bg-ink text-paper">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2">
            <div>
              <p className="text-sm tracking-[0.18em] text-sand uppercase">
                {t("indexEyebrow")}
              </p>
              <h1 className="mt-3 text-4xl leading-tight md:text-5xl">
                {t(`items.${slug}.title`)}
              </h1>
              <p className="mt-5 text-lg leading-8 text-white/80">
                {t(`items.${slug}.lede`)}
              </p>
            </div>
            {service ? (
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={service.image}
                  alt={t(`items.${slug}.imageAlt`)}
                  fill
                  priority
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            ) : null}
          </div>
        </header>
        <div className="mx-auto max-w-3xl px-5 py-14">
          {paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="mt-5 text-lg leading-8 text-ink/85 first:mt-0">
              {paragraph}
            </p>
          ))}
        </div>
        <section className="border-t border-ink/10 bg-paper">
          <div className="mx-auto max-w-6xl px-5 py-12">
            <h2 className="text-2xl">{t("related")}</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-3">
              {others.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/services/${item.slug as ServiceSlug}`}
                    className="block border border-ink/10 bg-white px-4 py-4 hover:border-sand"
                  >
                    {t(`items.${item.slug}.title`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </article>
      <CtaBand />
    </>
  );
}
