import type { Metadata } from "next";
import { Suspense } from "react";
import ContactForm from "@/components/contact/ContactForm";
import { getLocale } from "@/lib/get-locale";
import { messages } from "@/lib/messages";
import { site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const m = messages[await getLocale()];
  return {
    title: m.contact.metaTitle,
    description: m.contact.metaDescription,
  };
}

export default async function ContactPage() {
  const m = messages[await getLocale()];

  return (
    <main className="bg-ice pt-28 pb-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-glacier">
            {m.contact.eyebrow}
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-navy md:text-5xl">
            {m.contact.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted">{m.contact.intro}</p>
          <dl className="mt-8 space-y-4 text-sm">
            <div>
              <dt className="text-muted">{m.contact.phone}</dt>
              <dd>
                <a href={site.phoneHref} className="font-medium text-navy">
                  {site.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-muted">{m.contact.email}</dt>
              <dd>
                <a href={`mailto:${site.email}`} className="font-medium text-navy">
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-muted">{m.contact.whatsapp}</dt>
              <dd>
                <a href={site.whatsapp} className="font-medium text-navy">
                  {m.contact.whatsappLink}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-muted">{m.contact.hours}</dt>
              <dd className="font-medium text-navy">{m.hours}</dd>
            </div>
            <div>
              <dt className="text-muted">{m.contact.base}</dt>
              <dd className="font-medium text-navy">
                <ul className="space-y-1">
                  {site.warehouses.map((warehouse) => (
                    <li key={warehouse.name}>
                      {warehouse.name}
                      {warehouse.address ? ` — ${warehouse.address}` : ""}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-[2rem] border border-white bg-frost p-6 shadow-sm md:p-8">
          <Suspense fallback={<p className="text-sm text-muted">{m.contact.loading}</p>}>
            <ContactForm />
          </Suspense>
        </div>
      </div>
    </main>
  );
}
