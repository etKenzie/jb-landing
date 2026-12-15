"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useI18n } from "@/components/I18nProvider";
import SectionHeading from "@/components/SectionHeading";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { m } = useI18n();

  return (
    <section className="py-20">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading
          eyebrow={m.faq.eyebrow}
          title={m.faq.title}
          align="center"
        />
        <div className="mt-10 divide-y divide-line rounded-3xl border border-line bg-frost">
          {m.faq.items.map((item, index) => {
            const open = openIndex === index;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={open}
                  onClick={() => setOpenIndex(open ? null : index)}
                >
                  <span className="font-medium text-navy">{item.question}</span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-glacier transition-transform ${open ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {open ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-sm leading-relaxed text-muted">
                        {item.answer}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
