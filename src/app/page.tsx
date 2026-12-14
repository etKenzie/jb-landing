import Hero from "@/components/sections/home/Hero";
import Highlights from "@/components/sections/home/Highlights";
import CatalogPreview from "@/components/sections/home/CatalogPreview";
import HowItWorks from "@/components/sections/home/HowItWorks";
import ServiceAreas from "@/components/sections/home/ServiceAreas";
import FAQ from "@/components/sections/home/FAQ";
import ContactBand from "@/components/sections/home/ContactBand";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Highlights />
      <CatalogPreview />
      <HowItWorks />
      <ServiceAreas />
      <FAQ />
      <ContactBand />
    </main>
  );
}
