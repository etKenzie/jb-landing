import SectionHeading from "@/components/SectionHeading";
import { site } from "@/lib/site";

export default function ServiceAreas() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Coverage"
          title="First routes, ready to extend."
          description="Edit the city list in src/lib/site.ts when the delivery map is final."
        />
        <ul className="mt-10 flex flex-wrap gap-3">
          {site.serviceAreas.map((city) => (
            <li
              key={city}
              className="rounded-full border border-line bg-frost px-5 py-2 text-sm text-navy"
            >
              {city}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
