import { Snowflake, BookOpen, CalendarClock, Boxes } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { getLocale } from "@/lib/get-locale";
import { messages } from "@/lib/messages";

const icons = [Snowflake, BookOpen, CalendarClock, Boxes];

export default async function Highlights() {
  const m = messages[await getLocale()];

  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow={m.highlights.eyebrow}
          title={m.highlights.title}
          description={m.highlights.description}
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {m.highlights.items.map((item, index) => {
            const Icon = icons[index];
            return (
              <article
                key={item.title}
                className="rounded-3xl border border-line bg-frost p-6"
              >
                <Icon className="text-glacier" size={22} />
                <h3 className="mt-4 font-display text-2xl text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
