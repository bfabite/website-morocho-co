import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { contacts, services } from "@/lib/site";
import { Logo } from "./Logo";

export async function Footer() {
  const t = await getTranslations("Footer");
  const nav = await getTranslations("Nav");
  const serviceCopy = await getTranslations("Services.items");
  return (
    <footer className="bg-navy text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-6 text-white/80">
            {t("blurb")}
          </p>
        </div>
        <div>
          <h2 className="text-sm tracking-[0.16em] text-sand uppercase">
            {t("navigate")}
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/services" className="hover:text-sand">
                {nav("services")}
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-sand">
                {nav("about")}
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-sand">
                {nav("contact")}
              </Link>
            </li>
            <li>
              <Link href="/estimate" className="hover:text-sand">
                {nav("estimate")}
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm tracking-[0.16em] text-sand uppercase">
            {t("services")}
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="hover:text-sand"
                >
                  {serviceCopy(`${service.slug}.title`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm tracking-[0.16em] text-sand uppercase">
            {t("contact")}
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-white/85">
            <li>{t("connecticut")}</li>
            <li>
              <a href={`tel:${contacts.phones[0].tel}`} className="hover:text-sand">
                {contacts.phones[0].display}
              </a>
            </li>
            <li className="pt-2">{t("ecuador")}</li>
            <li>
              <a href={`tel:${contacts.phones[1].tel}`} className="hover:text-sand">
                {contacts.phones[1].display}
              </a>
            </li>
            <li className="pt-2">
              <a href={`mailto:${contacts.email}`} className="hover:text-sand">
                {contacts.email}
              </a>
            </li>
          </ul>
          <p className="mt-4 text-xs leading-5 text-sand">{t("placeholder")}</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl space-y-2 px-5 py-5 text-xs leading-5 text-white/60">
          <p>© {t("rights")}</p>
          <p>{t("credits")}</p>
        </div>
      </div>
    </footer>
  );
}
