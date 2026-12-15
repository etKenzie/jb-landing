import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/catalog/ProductCard";
import { Button } from "@/components/ui/button";
import { getProduct, getRelatedProducts, products } from "@/lib/catalog";
import { getLocale } from "@/lib/get-locale";
import { fill } from "@/lib/locale";
import { presentProduct } from "@/lib/localize";
import { messages } from "@/lib/messages";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const m = messages[locale];
  const product = getProduct(slug);
  if (!product) return { title: m.product.notFound };
  const item = presentProduct(product, locale);
  return {
    title: item.name,
    description: item.summary,
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const locale = await getLocale();
  const m = messages[locale];
  const item = presentProduct(product, locale);
  const related = getRelatedProducts(product);

  return (
    <main className="pt-28 pb-20">
      <div className="mx-auto max-w-6xl px-6">
        <Link href="/catalog" className="text-sm text-glacier hover:text-navy">
          {m.product.back}
        </Link>
        <div className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative h-full min-h-80 overflow-hidden rounded-[2rem] bg-ice">
            <Image
              src={product.image}
              alt={item.name}
              fill
              priority
              sizes="(min-width: 1024px) 640px, 100vw"
              className="object-cover"
            />
            <p className="absolute bottom-6 left-6 rounded-full bg-frost/90 px-3 py-1 text-sm font-medium uppercase tracking-[0.16em] text-navy">
              {item.categoryLabel}
            </p>
          </div>
          <div>
            <h1 className="font-display text-4xl text-navy md:text-5xl">{item.name}</h1>
            <p className="mt-4 text-base leading-relaxed text-muted">{item.summary}</p>
            <p className="mt-3 text-base leading-relaxed text-muted">{item.details}</p>
            <dl className="mt-6 grid grid-cols-3 gap-3 text-sm">
              <div className="rounded-2xl bg-frost p-4">
                <dt className="text-muted">{m.product.pack}</dt>
                <dd className="mt-1 font-medium text-navy">{item.pack}</dd>
              </div>
              <div className="rounded-2xl bg-frost p-4">
                <dt className="text-muted">{m.product.unit}</dt>
                <dd className="mt-1 font-medium text-navy">{item.unit}</dd>
              </div>
              <div className="rounded-2xl bg-frost p-4">
                <dt className="text-muted">{m.product.storage}</dt>
                <dd className="mt-1 font-medium text-navy">{item.storage}</dd>
              </div>
            </dl>
            <div className="mt-6">
              <Button asChild size="lg">
                <Link href={`/contact?product=${product.slug}`}>{m.product.request}</Link>
              </Button>
            </div>
          </div>
        </div>

        {related.length > 0 ? (
          <div className="mt-16">
            <h2 className="font-display text-3xl text-navy">
              {fill(m.product.moreIn, { category: item.categoryLabel })}
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {related.map((relatedProduct) => (
                <ProductCard key={relatedProduct.slug} product={relatedProduct} />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </main>
  );
}
