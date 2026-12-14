"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const faqs = [
  {
    question: "Who do you supply?",
    answer:
      "Restaurants, hotels, caterers, and retailers that buy frozen food by the carton. Household orders are not the focus.",
  },
  {
    question: "What is the minimum order?",
    answer:
      "The starter rule is one carton per SKU. We confirm the real minimum with you on the first order.",
  },
  {
    question: "How cold is the delivery?",
    answer:
      "Product is held and delivered at -18°C. It should go into your walk-in still frozen.",
  },
  {
    question: "Which areas do you cover?",
    answer:
      "The first route covers Jakarta, Bekasi, Tangerang, Depok, and Bandung. Ask us if your outlet sits just outside that list.",
  },
  {
    question: "Can I request an item that is not listed?",
    answer:
      "Yes. Use the contact form and name the product. The catalog on this site is starter data, not the full warehouse.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading
          eyebrow="Questions"
          title="Before you place the first order."
          align="center"
        />
        <div className="mt-10 divide-y divide-line rounded-3xl border border-line bg-frost">
          {faqs.map((item, index) => {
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
