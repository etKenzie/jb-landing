import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getLocale } from "@/lib/get-locale";
import { messages } from "@/lib/messages";

export default async function ContactBand() {
  const m = messages[await getLocale()];

  return (
    <section className="px-6 pb-20">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-[2rem] bg-navy px-8 py-10 text-white md:flex-row md:items-center">
        <div>
          <h2 className="font-display text-3xl md:text-4xl">{m.contactBand.title}</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/70">
            {m.contactBand.body}
          </p>
        </div>
        <Button asChild variant="amber" size="lg">
          <Link href="/contact">{m.contactBand.cta}</Link>
        </Button>
      </div>
    </section>
  );
}
