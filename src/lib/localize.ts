import type { Product, ProductCopy } from "@/lib/catalog";
import type { Locale } from "@/lib/locale";
import { messages } from "@/lib/messages";

export type PresentedProduct = Product & ProductCopy & { categoryLabel: string };

export function presentProduct(product: Product, locale: Locale): PresentedProduct {
  return {
    ...product,
    ...product[locale],
    categoryLabel: messages[locale].categories[product.category],
  };
}
