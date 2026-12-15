import SectionHeading from "@/components/SectionHeading";
import { getLocale } from "@/lib/get-locale";
import { messages } from "@/lib/messages";

export default async function HowItWorks() {
  const m = messages[await getLocale()];

  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={m.howItWorks.eyebrow} title={m.howItWorks.title} />
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {m.howItWorks.steps.map((item) => (
            <li key={item.step} className="rounded-3xl bg-ice p-6">
              <p className="font-display text-sm text-glacier">{item.step}</p>
              <h3 className="mt-4 font-display text-2xl text-navy">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
