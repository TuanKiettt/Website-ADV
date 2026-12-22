import { Clients } from "@/components/sections/Clients";
import { ContactCta } from "@/components/sections/ContactCta";
import { DuoSection } from "@/components/sections/DouSection";
import Hero from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Work } from "@/components/sections/Work";

export default function HomePage() {
  return (
    <div className="grid">
      <Hero />
      <Services />
      <Work />
      <Clients />
      <DuoSection />
      <ContactCta />
    </div>
  );
}