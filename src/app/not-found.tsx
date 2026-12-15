import Link from "next/link";
import { getLocale } from "@/lib/get-locale";
import { messages } from "@/lib/messages";

export default async function NotFound() {
  const m = messages[await getLocale()];

  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-glacier">404</p>
      <h1 className="mt-3 font-display text-4xl text-navy">{m.notFound.title}</h1>
      <Link href="/catalog" className="mt-6 text-sm font-medium text-glacier">
        {m.notFound.back}
      </Link>
    </main>
  );
}
