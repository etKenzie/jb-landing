import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "How Juragan Beku distributes frozen food to professional kitchens.",
};

const principles = [
  {
    title: "Temperature first",
    body: "If it is not still frozen at the door, the delivery has failed. That is the standard the route is built around.",
  },
  {
    title: "Wholesale, on purpose",
    body: "Packs are cartons and kilo bags for outlets. The catalog is written for a chef or a purchasing lead, not a household shopper.",
  },
  {
    title: "A short list, kept honest",
    body: "We would rather confirm stock than promise a SKU that is not in the freezer. Missing items can be requested.",
  },
];

export default function AboutPage() {
  return (
    <main className="pt-28 pb-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-glacier">
          About
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-navy md:text-6xl">
          Frozen distribution for kitchens that run on a clock.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          {site.name} buys, stores, and delivers frozen food for restaurants,
          hotels, caterers, and retail. The site is the front door: a catalog,
          a clear cold-chain promise, and a direct line to sales.
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {principles.map((item) => (
            <article key={item.title} className="rounded-3xl bg-ice p-6">
              <h2 className="font-display text-2xl text-navy">{item.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-[2rem] bg-navy px-8 py-10 text-white">
          <h2 className="font-display text-3xl">Ready for a first order?</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/70">
            Browse the starter catalog or send the list your outlet already buys.
            Phone, email, and hours live in one file so they are easy to update.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild variant="amber">
              <Link href="/catalog">Open the catalog</Link>
            </Button>
            <Button asChild variant="outline" className="border-white/20 bg-transparent text-white hover:bg-white hover:text-navy">
              <Link href="/contact">Contact</Link>
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
