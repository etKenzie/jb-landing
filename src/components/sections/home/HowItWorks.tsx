import SectionHeading from "@/components/SectionHeading";

const steps = [
  {
    step: "01",
    title: "Pick from the catalog",
    body: "Choose the SKUs and packs you need. If something is missing, ask for it on the contact form.",
  },
  {
    step: "02",
    title: "We confirm stock and a window",
    body: "Sales checks what is on hand and locks a delivery slot that fits your prep schedule.",
  },
  {
    step: "03",
    title: "It arrives still frozen",
    body: "The drop goes straight into the walk-in. No thawing on the dock, no guessing the temperature.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="How ordering works"
          title="Three steps from catalog to kitchen."
        />
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {steps.map((item) => (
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
