import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/catalog/ProductCard";
import SectionHeading from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { getFeaturedProducts } from "@/lib/catalog";
import { getLocale } from "@/lib/get-locale";
import { messages } from "@/lib/messages";

export default async function CatalogPreview() {
  const featured = getFeaturedProducts();
  const m = messages[await getLocale()];

  return (
    <section id="catalog" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow={m.catalogPreview.eyebrow}
            title={m.catalogPreview.title}
            description={m.catalogPreview.description}
          />
          <Button asChild variant="outline">
            <Link href="/catalog">
              {m.catalogPreview.cta}
              <ArrowRight size={16} />
            </Link>
          </Button>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
