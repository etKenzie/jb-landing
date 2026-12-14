import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-glacier">
        404
      </p>
      <h1 className="mt-3 font-display text-4xl text-navy">
        That page is not in the catalog.
      </h1>
      <Link href="/catalog" className="mt-6 text-sm font-medium text-glacier">
        Back to the catalog
      </Link>
    </main>
  );
}
