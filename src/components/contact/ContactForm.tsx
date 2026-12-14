"use client";

import { FormEvent, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getProduct } from "@/lib/catalog";

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const searchParams = useSearchParams();
  const productSlug = searchParams.get("product") ?? "";
  const product = productSlug ? getProduct(productSlug) : undefined;

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState(
    product ? `I would like to order ${product.name}.` : ""
  );
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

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
          product: product?.name ?? "",
        }),
      });

      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        throw new Error(data.error || "Failed to send message");
      }

      setStatus("success");
      setName("");
      setCompany("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch (submitError) {
      setStatus("error");
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Failed to send message"
      );
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {product ? (
        <p className="rounded-2xl bg-ice px-4 py-3 text-sm text-navy">
          Asking about <span className="font-medium">{product.name}</span>
        </p>
      ) : null}

      <Field label="Name" id="name">
        <input
          id="name"
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          className={inputClass}
          placeholder="Your name"
        />
      </Field>
      <Field label="Outlet or company" id="company">
        <input
          id="company"
          value={company}
          onChange={(event) => setCompany(event.target.value)}
          className={inputClass}
          placeholder="Restaurant, hotel, or store"
        />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Email" id="email">
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={inputClass}
            placeholder="you@kitchen.com"
          />
        </Field>
        <Field label="Phone" id="phone">
          <input
            id="phone"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            className={inputClass}
            placeholder="+62…"
          />
        </Field>
      </div>
      <Field label="What do you need?" id="message">
        <textarea
          id="message"
          required
          rows={5}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className={`${inputClass} rounded-2xl`}
          placeholder="SKUs, packs, and how often you need a drop."
        />
      </Field>

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-full bg-navy px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-glacier disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>

      {status === "success" ? (
        <p className="text-sm text-glacier">
          Thanks. We received your message and will reply with stock and a
          delivery window.
        </p>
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
