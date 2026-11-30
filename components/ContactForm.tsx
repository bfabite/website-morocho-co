"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Field, controlClass } from "./Field";

type Errors = Partial<Record<"name" | "email" | "phone" | "zone" | "message", string>>;

export function ContactForm() {
  const t = useTranslations("ContactForm");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next: Errors = {};
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const zone = String(data.get("zone") ?? "");
    const message = String(data.get("message") ?? "").trim();

    if (name.length < 2) next.name = t("errors.name");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = t("errors.email");
    if (phone.replace(/\D/g, "").length < 7) next.phone = t("errors.phone");
    if (zone !== "connecticut" && zone !== "ecuador") next.zone = t("errors.zone");
    if (message.length < 10) next.message = t("errors.message");

    setErrors(next);
    if (Object.keys(next).length === 0) setSent(true);
  }

  if (sent) {
    return (
      <div role="status" className="border border-forest/30 bg-forest/5 p-6">
        <h2 className="text-2xl text-forest">{t("successTitle")}</h2>
        <p className="mt-3 leading-7">{t("successBody")}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      <Field id="contact-name" label={t("name")} error={errors.name}>
        <input
          id="contact-name"
          name="name"
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          className={controlClass}
        />
      </Field>
      <Field id="contact-email" label={t("email")} error={errors.email}>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          className={controlClass}
        />
      </Field>
      <Field id="contact-phone" label={t("phone")} error={errors.phone}>
        <input
          id="contact-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "contact-phone-error" : undefined}
          className={controlClass}
        />
      </Field>
      <Field id="contact-zone" label={t("zone")} error={errors.zone}>
        <select
          id="contact-zone"
          name="zone"
          defaultValue=""
          aria-invalid={Boolean(errors.zone)}
          aria-describedby={errors.zone ? "contact-zone-error" : undefined}
          className={controlClass}
        >
          <option value="">{t("zonePlaceholder")}</option>
          <option value="connecticut">{t("connecticut")}</option>
          <option value="ecuador">{t("ecuador")}</option>
        </select>
      </Field>
      <Field id="contact-message" label={t("message")} error={errors.message}>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={controlClass}
        />
      </Field>
      <button type="submit" className="bg-ink px-6 py-3 font-medium text-paper hover:bg-navy">
        {t("submit")}
      </button>
    </form>
  );
}
