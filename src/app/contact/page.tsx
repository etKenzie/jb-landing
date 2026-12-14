import type { Metadata } from "next";
import { Suspense } from "react";
import ContactForm from "@/components/contact/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Request a delivery window or ask about a frozen food SKU.",
};

export default function ContactPage() {
  return (
    <main className="bg-ice pt-28 pb-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-glacier">
            Contact
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-navy md:text-5xl">
            Send the order, or just the question.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Tell us the outlet, the SKUs, and how often you need a drop. We
            reply with what is in stock and a delivery window.
          </p>
          <dl className="mt-8 space-y-4 text-sm">
            <div>
              <dt className="text-muted">Phone</dt>
              <dd>
                <a href={site.phoneHref} className="font-medium text-navy">
                  {site.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-muted">Email</dt>
              <dd>
                <a href={`mailto:${site.email}`} className="font-medium text-navy">
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-muted">WhatsApp</dt>
              <dd>
                <a href={site.whatsapp} className="font-medium text-navy">
                  Message the sales line
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-muted">Hours</dt>
              <dd className="font-medium text-navy">{site.hours}</dd>
            </div>
            <div>
              <dt className="text-muted">Base</dt>
              <dd className="font-medium text-navy">{site.address}</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-[2rem] border border-white bg-frost p-6 shadow-sm md:p-8">
          <Suspense fallback={<p className="text-sm text-muted">Loading the form…</p>}>
            <ContactForm />
          </Suspense>
        </div>
      </div>
    </main>
  );
}
