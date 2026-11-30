import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { EstimateForm } from "@/components/EstimateForm";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";
import { services } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta.estimate" });
  return pageMetadata({
    locale,
    path: "/estimate",
    title: t("title"),
    description: t("description"),
  });
}

export default async function EstimatePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Estimate");
  const servicesCopy = await getTranslations("Services.items");
  const serviceLabels = Object.fromEntries(
    services.map((service) => [service.slug, servicesCopy(`${service.slug}.title`)]),
  );

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} lede={t("lede")} />
      <section className="mx-auto max-w-3xl px-5 py-16">
        <EstimateForm serviceLabels={serviceLabels} />
      </section>
    </>
  );
}
