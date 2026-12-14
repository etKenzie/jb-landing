import Link from "next/link";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <p className="font-display text-2xl">{site.name}</p>
          <p className="mt-3 text-sm leading-relaxed text-white/70">
            {site.tagline}
          </p>
        </div>

        <div>
          <p className="text-sm font-medium">Browse</p>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li>
              <Link href="/catalog" className="hover:text-white">
                Catalog
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-medium">Contact</p>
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
            <li>{site.address}</li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-medium">Hours</p>
          <p className="mt-3 text-sm leading-relaxed text-white/70">{site.hours}</p>
          <a
            href={site.whatsapp}
            className="mt-4 inline-flex text-sm text-amber hover:text-white"
          >
            Message on WhatsApp
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-6 py-6 text-center text-sm text-white/50">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
