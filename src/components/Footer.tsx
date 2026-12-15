import Link from "next/link";
import { getLocale } from "@/lib/get-locale";
import { messages } from "@/lib/messages";
import { site } from "@/lib/site";

export default async function Footer() {
  const m = messages[await getLocale()];

  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <p className="font-display text-2xl">{site.name}</p>
          <p className="mt-3 text-sm leading-relaxed text-white/70">{m.tagline}</p>
        </div>

        <div>
          <p className="text-sm font-medium">{m.footer.browse}</p>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li>
              <Link href="/catalog" className="hover:text-white">
                {m.nav.catalog}
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white">
                {m.nav.about}
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">
                {m.nav.contact}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-medium">{m.footer.contact}</p>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li>
              <a href={site.phoneHref} className="hover:text-white">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-white">
                {site.email}
              </a>
            </li>
            {site.warehouses.map((warehouse) => (
              <li key={warehouse.name}>
                {warehouse.name}
                {warehouse.address ? `, ${warehouse.address}` : ""}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-medium">{m.footer.hours}</p>
          <p className="mt-3 text-sm leading-relaxed text-white/70">{m.hours}</p>
          <a
            href={site.whatsapp}
            className="mt-4 inline-flex text-sm text-amber hover:text-white"
          >
            {m.footer.whatsapp}
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-6 py-6 text-center text-sm text-white/50">
          © {new Date().getFullYear()} {site.name}. {m.footer.rights}
        </p>
      </div>
    </footer>
  );
}
