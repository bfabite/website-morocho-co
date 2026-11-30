"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { Logo } from "./Logo";

const links = [
  { href: "/services", key: "services" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
] as const;

export function Header() {
  const t = useTranslations("Nav");
  const [open, setOpen] = useState(false);

  function close() {
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 bg-ink text-paper">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <Logo />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          <LocaleSwitcher />
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-white/90 hover:text-white"
            >
              {t(link.key)}
            </Link>
          ))}
          <Link
            href="/estimate"
            className="border border-white px-4 py-2 text-sm text-white hover:bg-white hover:text-ink"
          >
            {t("estimate")}
          </Link>
        </nav>
        <button
          type="button"
          className="border border-white/40 px-3 py-2 text-sm lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? t("closeMenu") : t("openMenu")}
        </button>
      </div>
      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-white/15 px-5 py-4 lg:hidden"
          aria-label="Main"
        >
          <div className="flex flex-col gap-4">
            <LocaleSwitcher />
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                className="text-lg"
              >
                {t(link.key)}
              </Link>
            ))}
            <Link
              href="/estimate"
              onClick={close}
              className="border border-white px-4 py-3 text-center"
            >
              {t("estimate")}
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
