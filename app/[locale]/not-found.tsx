import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("NotFound");

  return (
    <section className="mx-auto max-w-3xl px-5 py-24">
      <h1 className="text-4xl">{t("title")}</h1>
      <p className="mt-4 text-lg leading-8">{t("body")}</p>
      <Link href="/" className="mt-8 inline-flex bg-ink px-5 py-3 text-paper">
        {t("home")}
      </Link>
    </section>
  );
}
