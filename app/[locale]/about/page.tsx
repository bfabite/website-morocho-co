import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta.about" });
  return pageMetadata({
    locale,
    path: "/about",
    title: t("title"),
    description: t("description"),
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("About");
  const story = t.raw("story") as string[];
  const craft = t.raw("craft") as string[];

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} lede={t("lede")} />
      <section className="mx-auto max-w-6xl px-5 py-16">
        <p className="border border-sand bg-sand/20 px-4 py-3 text-sm leading-6">
          {t("draftNote")}
        </p>
        <div className="mt-12 grid gap-12 md:grid-cols-[180px_1fr] md:items-start">
          <Image
            src="/brand/logo-full.png"
            alt="Morocho Construction"
            width={597}
            height={279}
            className="h-auto w-44"
          />
          <div>
            <h2 className="text-3xl">{t("storyTitle")}</h2>
            {story.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="mt-4 text-lg leading-8 text-ink/85">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          <article className="border-t-4 border-forest bg-white p-6">
            <h2 className="text-2xl">{t("craftTitle")}</h2>
            {craft.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="mt-4 leading-7 text-ink/85">
                {paragraph}
              </p>
            ))}
          </article>
          <article className="border-t-4 border-clay bg-white p-6">
            <h2 className="text-2xl">{t("areasTitle")}</h2>
            <h3 className="mt-5 text-lg">Connecticut</h3>
            <p className="mt-2 leading-7 text-ink/85">{t("connecticut")}</p>
            <h3 className="mt-5 text-lg">Ecuador</h3>
            <p className="mt-2 leading-7 text-ink/85">{t("ecuador")}</p>
          </article>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
