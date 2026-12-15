import { cookies } from "next/headers";
import { defaultLocale, isLocale, type Locale } from "@/lib/locale";

export async function getLocale(): Promise<Locale> {
  const store = await cookies();
  const value = store.get("locale")?.value;
  return isLocale(value) ? value : defaultLocale;
}
