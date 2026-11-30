"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

const locales = [
  { code: "en", label: "EN" },
  { code: "es", label: "ES" },
] as const;

export function LocaleSwitcher({ className = "" }: { className?: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("Nav");

  return (
    <div
      className={`flex items-center gap-2 text-sm font-medium tracking-wide ${className}`}
      role="group"
      aria-label={t("language")}
    >
      {locales.map((item, index) => (
        <span key={item.code} className="flex items-center gap-2">
          {index > 0 ? <span aria-hidden="true" className="text-white/40">|</span> : null}
          <button
            type="button"
            lang={item.code}
            aria-current={locale === item.code ? "true" : undefined}
            onClick={() => router.replace(pathname, { locale: item.code })}
            className={
              locale === item.code
                ? "text-sand"
                : "text-white/75 hover:text-white"
            }
          >
            {item.label}
          </button>
        </span>
      ))}
    </div>
  );
}
