import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/catalog/ProductCard";
import SectionHeading from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { getFeaturedProducts } from "@/lib/catalog";

export default function CatalogPreview() {
  const featured = getFeaturedProducts();

  return (
    <section id="catalog" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Catalog"
            title="A starter range you can replace with live stock."
            description="These items are sample data in src/lib/catalog.ts. Swap in real SKUs, packs, and photos when the inventory is ready."
          />
          <Button asChild variant="outline">
            <Link href="/catalog">
              Full catalog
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
