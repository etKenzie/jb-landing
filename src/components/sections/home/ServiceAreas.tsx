import SectionHeading from "@/components/SectionHeading";
import { getLocale } from "@/lib/get-locale";
import { messages } from "@/lib/messages";
import { site } from "@/lib/site";

export default async function ServiceAreas() {
  const m = messages[await getLocale()];

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow={m.coverage.eyebrow}
          title={m.coverage.title}
          description={m.coverage.description}
        />
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {site.serviceAreas.map((area) => (
            <li
              key={area.name}
              className="rounded-3xl border border-line bg-frost px-5 py-6"
            >
              <p className="font-display text-2xl font-semibold text-navy">{area.name}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-glacier">
            {m.coverage.warehouses}
          </p>
          <ul className="mt-4 grid gap-3 md:grid-cols-3">
            {site.warehouses.map((warehouse) => (
              <li
                key={warehouse.name}
                className="rounded-3xl border border-line bg-ice px-5 py-5"
              >
                <p className="font-display text-2xl font-semibold text-navy">{warehouse.name}</p>
                {warehouse.address ? (
                  <p className="mt-2 text-sm leading-relaxed text-muted">{warehouse.address}</p>
                ) : null}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm font-medium text-glacier">{m.coverage.held}</p>
        </div>
      </div>
    </section>
  );
}
