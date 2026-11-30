import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";
import { contacts } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta.contact" });
  return pageMetadata({
    locale,
    path: "/contact",
    title: t("title"),
    description: t("description"),
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Contact");
  const [connecticut, ecuador] = contacts.phones;

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} lede={t("lede")} />
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="border border-sand bg-sand/20 px-4 py-3 text-sm leading-6">
            {t("note")}
          </p>
          <div className="mt-8 space-y-6">
            <article>
              <h2 className="text-xl">{t("connecticut")}</h2>
              <p className="mt-2 text-sm text-ink/60">{t("phoneLabel")}</p>
              <a href={`tel:${connecticut.tel}`} className="text-lg hover:text-navy">
                {connecticut.display}
              </a>
            </article>
            <article>
              <h2 className="text-xl">{t("ecuador")}</h2>
              <p className="mt-2 text-sm text-ink/60">{t("phoneLabel")}</p>
              <a href={`tel:${ecuador.tel}`} className="text-lg hover:text-navy">
                {ecuador.display}
              </a>
            </article>
            <article>
              <p className="text-sm text-ink/60">{t("emailLabel")}</p>
              <a href={`mailto:${contacts.email}`} className="text-lg hover:text-navy">
                {contacts.email}
              </a>
            </article>
          </div>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
