import Link from "next/link";
import { categoryStyles, type Product } from "@/lib/catalog";

export default function ProductCard({ product }: { product: Product }) {
  const style = categoryStyles[product.category];

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-frost">
      <div className={`flex h-32 items-end p-5 ${style.panel}`}>
        <span className="text-xs font-medium uppercase tracking-[0.16em]">
          {product.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-2xl text-navy">{product.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
          {product.summary}
        </p>
        <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div>
            <dt className="text-muted">Pack</dt>
            <dd className="font-medium text-navy">{product.pack}</dd>
          </div>
          <div>
            <dt className="text-muted">Storage</dt>
            <dd className="font-medium text-navy">{product.storage}</dd>
          </div>
        </dl>
        <Link
          href={`/catalog/${product.slug}`}
          className="mt-5 text-sm font-medium text-glacier hover:text-navy"
        >
          View item
        </Link>
      </div>
    </article>
  );
}
