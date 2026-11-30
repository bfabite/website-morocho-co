"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { services } from "@/lib/site";
import { Field, controlClass } from "./Field";

type Errors = Partial<
  Record<"name" | "email" | "phone" | "zone" | "service" | "message", string>
>;

export function EstimateForm({ serviceLabels }: { serviceLabels: Record<string, string> }) {
  const t = useTranslations("EstimateForm");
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
    const service = String(data.get("service") ?? "");
    const message = String(data.get("message") ?? "").trim();

    if (name.length < 2) next.name = t("errors.name");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = t("errors.email");
    if (phone.replace(/\D/g, "").length < 7) next.phone = t("errors.phone");
    if (zone !== "connecticut" && zone !== "ecuador") next.zone = t("errors.zone");
    if (!services.some((item) => item.slug === service)) next.service = t("errors.service");
    if (message.length < 20) next.message = t("errors.message");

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
      <div className="grid gap-5 md:grid-cols-2">
        <Field id="estimate-name" label={t("name")} error={errors.name}>
          <input
            id="estimate-name"
            name="name"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "estimate-name-error" : undefined}
            className={controlClass}
          />
        </Field>
        <Field id="estimate-email" label={t("email")} error={errors.email}>
          <input
            id="estimate-email"
            name="email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "estimate-email-error" : undefined}
            className={controlClass}
          />
        </Field>
        <Field id="estimate-phone" label={t("phone")} error={errors.phone}>
          <input
            id="estimate-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "estimate-phone-error" : undefined}
            className={controlClass}
          />
        </Field>
        <Field id="estimate-city" label={t("city")}>
          <input id="estimate-city" name="city" autoComplete="address-level2" className={controlClass} />
        </Field>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <Field id="estimate-zone" label={t("zone")} error={errors.zone}>
          <select
            id="estimate-zone"
            name="zone"
            defaultValue=""
            aria-invalid={Boolean(errors.zone)}
            aria-describedby={errors.zone ? "estimate-zone-error" : undefined}
            className={controlClass}
          >
            <option value="">{t("zonePlaceholder")}</option>
            <option value="connecticut">{t("connecticut")}</option>
            <option value="ecuador">{t("ecuador")}</option>
          </select>
        </Field>
        <Field id="estimate-service" label={t("service")} error={errors.service}>
          <select
            id="estimate-service"
            name="service"
            defaultValue=""
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? "estimate-service-error" : undefined}
            className={controlClass}
          >
            <option value="">{t("servicePlaceholder")}</option>
            {services.map((service) => (
              <option key={service.slug} value={service.slug}>
                {serviceLabels[service.slug]}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <Field id="estimate-message" label={t("message")} error={errors.message}>
        <textarea
          id="estimate-message"
          name="message"
          rows={6}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "estimate-message-error" : undefined}
          className={controlClass}
        />
      </Field>
      <button type="submit" className="bg-ink px-6 py-3 font-medium text-paper hover:bg-navy">
        {t("submit")}
      </button>
    </form>
  );
}
