import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export async function CtaBand() {
  const t = await getTranslations("Cta");

  return (
    <section className="bg-forest text-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-16 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h2 className="text-3xl md:text-4xl">{t("title")}</h2>
          <p className="mt-3 text-white/85">{t("body")}</p>
        </div>
        <Link
          href="/estimate"
          className="inline-flex justify-center bg-paper px-6 py-3 font-medium text-ink hover:bg-sand"
        >
          {t("button")}
        </Link>
      </div>
    </section>
  );
}
