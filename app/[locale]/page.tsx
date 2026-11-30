import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CtaBand } from "@/components/CtaBand";
import { ServiceCards } from "@/components/ServiceCards";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta.home" });
  return pageMetadata({
    locale,
    path: "",
    title: t("title"),
    description: t("description"),
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Home");
  const nav = await getTranslations("Nav");

  return (
    <>
      <section className="relative isolate min-h-[78vh] bg-ink text-paper">
        <Image
          src="/images/hero.jpg"
          alt={t("heroImageAlt")}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/55 to-ink/20" />
        <div className="relative mx-auto flex min-h-[78vh] max-w-6xl items-center px-5 py-20">
          <div className="max-w-xl">
            <h1 className="text-5xl leading-[1.05] font-medium tracking-tight md:text-6xl lg:text-7xl">
              {t("heroTitle")}
            </h1>
            <p className="mt-5 max-w-md text-lg leading-8 text-white/90">
              {t("heroSubtitle")}
            </p>
            <Link
              href="/estimate"
              className="mt-8 inline-flex bg-paper px-6 py-3 font-medium text-ink hover:bg-sand"
            >
              {nav("estimate")}
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-ink text-paper" aria-labelledby="services-heading">
        <div className="mx-auto max-w-6xl px-5 pt-4 pb-20">
          <h2 id="services-heading" className="text-4xl md:text-5xl">
            {t("servicesTitle")}
          </h2>
          <p className="mt-4 max-w-2xl text-white/75">{t("servicesLede")}</p>
          <div className="mt-10">
            <ServiceCards />
          </div>
        </div>
      </section>

      <section className="bg-navy text-paper" aria-labelledby="markets-heading">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <p className="text-sm tracking-[0.18em] text-sand uppercase">
            {t("marketsEyebrow")}
          </p>
          <h2 id="markets-heading" className="mt-3 text-4xl">
            {t("marketsTitle")}
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <article className="border border-white/15 p-6">
              <h3 className="text-2xl">{t("connecticutTitle")}</h3>
              <p className="mt-3 leading-7 text-white/80">{t("connecticutBody")}</p>
            </article>
            <article className="border border-white/15 p-6">
              <h3 className="text-2xl">{t("ecuadorTitle")}</h3>
              <p className="mt-3 leading-7 text-white/80">{t("ecuadorBody")}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-paper" aria-labelledby="about-heading">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-[1.2fr_0.8fr] md:items-center">
          <div>
            <p className="text-sm tracking-[0.18em] text-clay uppercase">
              {t("aboutEyebrow")}
            </p>
            <h2 id="about-heading" className="mt-3 text-4xl">
              {t("aboutTitle")}
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-8 text-ink/80">
              {t("aboutBody")}
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex border border-ink px-5 py-3 font-medium hover:bg-ink hover:text-paper"
            >
              {t("aboutLink")}
            </Link>
          </div>
          <div className="border-l-4 border-sand bg-white p-8">
            <p className="text-sm tracking-[0.16em] text-forest uppercase">
              {t("marketsTitle")}
            </p>
            <p className="mt-4 text-2xl leading-snug">{t("servicesLede")}</p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
