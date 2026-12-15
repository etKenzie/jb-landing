"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ThermometerSnowflake } from "lucide-react";
import { useI18n } from "@/components/I18nProvider";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/catalog";
import { fill } from "@/lib/locale";
import { site } from "@/lib/site";

export default function Hero() {
  const { m } = useI18n();

  return (
    <section className="bg-ice pt-28 pb-16 md:pt-32 md:pb-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-glacier">
            {m.hero.eyebrow}
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-navy md:text-6xl">
            {m.hero.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            {fill(m.hero.body, { name: site.name })}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/catalog">
                {m.hero.catalog}
                <ArrowRight size={16} />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">{m.hero.sales}</Link>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="rounded-[2rem] bg-navy p-6 text-white shadow-xl shadow-navy/10 md:p-8"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm text-white/70">{m.hero.chain}</p>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-sm">
              <ThermometerSnowflake size={14} />
              -18°C
            </span>
          </div>
          <p className="mt-8 font-display text-4xl leading-tight">{m.hero.packed}</p>
          <ul className="mt-8 space-y-3 text-sm text-white/80">
            {m.hero.rows.map((row, index) => (
              <li
                key={row.label}
                className={`flex justify-between ${
                  index < m.hero.rows.length - 1 ? "border-b border-white/10 pb-3" : ""
                }`}
              >
                <span>{row.label}</span>
                <span>{row.value}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <dl className="mx-auto mt-14 grid max-w-6xl gap-4 px-6 sm:grid-cols-3">
        {m.hero.stats.map((stat) => (
          <div key={stat.key} className="rounded-2xl bg-frost px-5 py-4">
            <dt className="font-display text-3xl text-navy">
              {stat.key === "items"
                ? products.length
                : stat.key === "cities"
                  ? site.serviceAreas.length
                  : stat.value}
            </dt>
            <dd className="mt-1 text-sm text-muted">{stat.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
