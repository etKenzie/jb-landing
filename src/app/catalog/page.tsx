import type { Metadata } from "next";
import CatalogBrowser from "@/components/catalog/CatalogBrowser";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Catalog",
  description:
    "Browse frozen seafood, meat, ready-to-cook items, vegetables, and dairy from Juragan Beku.",
};

export default function CatalogPage() {
  return (
    <main className="bg-white pt-28 pb-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Catalog"
          title="Frozen food, packed for wholesale."
          description="Filter by category or search by name. Each item opens a short spec and a way to request it."
        />
        <div className="mt-10">
          <CatalogBrowser />
        </div>
      </div>
    </main>
  );
}
