import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getLocale } from "@/lib/get-locale";
import { fill } from "@/lib/locale";
import { messages } from "@/lib/messages";
import { site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const m = messages[await getLocale()];
  return {
    title: m.about.metaTitle,
    description: m.about.metaDescription,
  };
}

export default async function AboutPage() {
  const m = messages[await getLocale()];

  return (
    <main className="pt-28 pb-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-glacier">
          {m.about.eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-navy md:text-6xl">
          {m.about.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          {fill(m.about.intro, { name: site.name })}
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {m.about.principles.map((item) => (
            <article key={item.title} className="rounded-3xl bg-ice p-6">
              <h2 className="font-display text-2xl text-navy">{item.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-[2rem] bg-navy px-8 py-10 text-white">
          <h2 className="font-display text-3xl">{m.about.ready}</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/70">{m.about.note}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild variant="amber">
              <Link href="/catalog">{m.about.catalog}</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-white/20 bg-transparent text-white hover:bg-white hover:text-navy"
            >
              <Link href="/contact">{m.about.contact}</Link>
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
