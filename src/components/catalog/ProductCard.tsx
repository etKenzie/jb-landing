"use client";

import Image from "next/image";
import Link from "next/link";
import { useI18n } from "@/components/I18nProvider";
import { type Product } from "@/lib/catalog";
import { presentProduct } from "@/lib/localize";

export default function ProductCard({ product }: { product: Product }) {
  const { locale, m } = useI18n();
  const item = presentProduct(product, locale);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-frost">
      <div className="relative h-44 bg-ice">
        <Image
          src={product.image}
          alt={item.name}
          fill
          sizes="(min-width: 1280px) 360px, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
        <span className="absolute bottom-3 left-3 rounded-full bg-frost/90 px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] text-navy">
          {item.categoryLabel}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-2xl text-navy">{item.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{item.summary}</p>
        <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div>
            <dt className="text-muted">{m.product.pack}</dt>
            <dd className="font-medium text-navy">{item.pack}</dd>
          </div>
          <div>
            <dt className="text-muted">{m.product.storage}</dt>
            <dd className="font-medium text-navy">{item.storage}</dd>
          </div>
        </dl>
        <Link
          href={`/catalog/${product.slug}`}
          className="mt-5 text-sm font-medium text-glacier hover:text-navy"
        >
          {m.product.view}
        </Link>
      </div>
    </article>
  );
}
