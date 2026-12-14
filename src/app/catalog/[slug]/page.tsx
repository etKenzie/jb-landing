import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/catalog/ProductCard";
import { Button } from "@/components/ui/button";
import {
  categoryStyles,
  getProduct,
  getRelatedProducts,
  products,
} from "@/lib/catalog";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Item not found" };
  return {
    title: product.name,
    description: product.summary,
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product);
  const style = categoryStyles[product.category];

  return (
    <main className="pt-28 pb-20">
      <div className="mx-auto max-w-6xl px-6">
        <Link href="/catalog" className="text-sm text-glacier hover:text-navy">
          Back to catalog
        </Link>
        <div className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className={`flex min-h-64 items-end rounded-[2rem] p-8 ${style.panel}`}>
            <p className="text-sm font-medium uppercase tracking-[0.18em]">
              {product.category}
            </p>
          </div>
          <div>
            <h1 className="font-display text-4xl text-navy md:text-5xl">
              {product.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {product.details}
            </p>
            <dl className="mt-6 grid grid-cols-3 gap-3 text-sm">
              <div className="rounded-2xl bg-frost p-4">
                <dt className="text-muted">Pack</dt>
                <dd className="mt-1 font-medium text-navy">{product.pack}</dd>
              </div>
              <div className="rounded-2xl bg-frost p-4">
                <dt className="text-muted">Unit</dt>
                <dd className="mt-1 font-medium text-navy">{product.unit}</dd>
              </div>
              <div className="rounded-2xl bg-frost p-4">
                <dt className="text-muted">Storage</dt>
                <dd className="mt-1 font-medium text-navy">{product.storage}</dd>
              </div>
            </dl>
            <div className="mt-6">
              <Button asChild size="lg">
                <Link href={`/contact?product=${product.slug}`}>
                  Request this item
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {related.length > 0 ? (
          <div className="mt-16">
            <h2 className="font-display text-3xl text-navy">More in {product.category}</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.slug} product={item} />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </main>
  );
}
