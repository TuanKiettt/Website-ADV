import Hero from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Work } from "@/components/sections/Work";

export default function HomePage() {
  return (
    <div className="py-3">
      <Hero />
      <Services />
      <Work />
    </div>
  );
}