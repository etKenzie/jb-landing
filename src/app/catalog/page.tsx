import type { Metadata } from "next";
import CatalogBrowser from "@/components/catalog/CatalogBrowser";
import SectionHeading from "@/components/SectionHeading";
import { getLocale } from "@/lib/get-locale";
import { messages } from "@/lib/messages";

export async function generateMetadata(): Promise<Metadata> {
  const m = messages[await getLocale()];
  return {
    title: m.catalogPage.metaTitle,
    description: m.catalogPage.metaDescription,
  };
}

export default async function CatalogPage() {
  const m = messages[await getLocale()];

  return (
    <main className="bg-white pt-28 pb-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow={m.catalogPage.eyebrow}
          title={m.catalogPage.title}
          description={m.catalogPage.description}
        />
        <div className="mt-10">
          <CatalogBrowser />
        </div>
      </div>
    </main>
  );
}
