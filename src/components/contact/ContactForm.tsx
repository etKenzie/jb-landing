"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useI18n } from "@/components/I18nProvider";
import { getProduct } from "@/lib/catalog";
import { fill } from "@/lib/locale";
import { presentProduct } from "@/lib/localize";

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const searchParams = useSearchParams();
  const { locale, m } = useI18n();
  const productSlug = searchParams.get("product") ?? "";
  const product = productSlug ? getProduct(productSlug) : undefined;
  const item = product ? presentProduct(product, locale) : undefined;
  const orderLine = item ? fill(m.form.orderTemplate, { name: item.name }) : "";
  const previousTemplate = useRef(orderLine);

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState(orderLine);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    const previous = previousTemplate.current;
    previousTemplate.current = orderLine;
    setMessage((current) => (current === previous ? orderLine : current));
  }, [orderLine]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setStatus("sending");
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          company,
          email,
          phone,
          message,
          product: item?.name ?? "",
        }),
      });

      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        throw new Error(data.error || m.errors.failed);
      }

      setStatus("success");
      setName("");
      setCompany("");
      setEmail("");
      setPhone("");
      setMessage("");
      previousTemplate.current = "";
    } catch (submitError) {
      setStatus("error");
      setError(submitError instanceof Error ? submitError.message : m.errors.failed);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {item ? (
        <p className="rounded-2xl bg-ice px-4 py-3 text-sm text-navy">
          {m.form.asking} <span className="font-medium">{item.name}</span>
        </p>
      ) : null}

      <Field label={m.form.name} id="name">
        <input
          id="name"
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          className={inputClass}
          placeholder={m.form.namePlaceholder}
        />
      </Field>
      <Field label={m.form.company} id="company">
        <input
          id="company"
          value={company}
          onChange={(event) => setCompany(event.target.value)}
          className={inputClass}
          placeholder={m.form.companyPlaceholder}
        />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={m.form.email} id="email">
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={inputClass}
            placeholder={m.form.emailPlaceholder}
          />
        </Field>
        <Field label={m.form.phone} id="phone">
          <input
            id="phone"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            className={inputClass}
            placeholder={m.form.phonePlaceholder}
          />
        </Field>
      </div>
      <Field label={m.form.message} id="message">
        <textarea
          id="message"
          required
          rows={5}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className={`${inputClass} rounded-2xl`}
          placeholder={m.form.messagePlaceholder}
        />
      </Field>

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-full bg-navy px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-glacier disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "sending" ? m.form.sending : m.form.send}
      </button>

      {status === "success" ? (
        <p className="text-sm text-glacier">{m.form.success}</p>
      ) : null}
      {status === "error" ? <p className="text-sm text-red-700">{error}</p> : null}
    </form>
  );
}

const inputClass =
  "w-full rounded-full border border-line bg-white px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-glacier";

function Field({
  label,
  id,
  children,
}: {
  label: string;
  id: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-navy">
        {label}
      </label>
      {children}
    </div>
  );
}
