import { Snowflake, BookOpen, CalendarClock, Boxes } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const highlights = [
  {
    icon: Snowflake,
    title: "A real cold chain",
    body: "Product stays at freezer temperature from intake through the drop at your kitchen.",
  },
  {
    icon: BookOpen,
    title: "A catalog, not a spreadsheet",
    body: "SKUs are grouped the way a kitchen buys: seafood, meat, ready-to-cook, vegetables, dairy.",
  },
  {
    icon: CalendarClock,
    title: "Routes you can plan around",
    body: "Standing orders and scheduled windows, so the walk-in is stocked before service.",
  },
  {
    icon: Boxes,
    title: "Wholesale packs",
    body: "Cartons and kilo packs sized for outlets, not for a household freezer.",
  },
];

export default function Highlights() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Why kitchens call us"
          title="Distribution built around service, not around a shopper."
          description="A catalog you can order from, a freezer that holds the line, and a route that lands before service."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {highlights.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-line bg-frost p-6"
            >
              <item.icon className="text-glacier" size={22} />
              <h3 className="mt-4 font-display text-2xl text-navy">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
