import { Hero } from "@/components/sections/hero"
import { ServicesGrid } from "@/components/sections/services-grid"
import { Team } from "@/components/sections/team"
import { Testimonials } from "@/components/sections/testimonials"

export default function Home() {
  return (
    <div className="flex flex-col gap-0">
      <Hero />
      <ServicesGrid />
      <Team />
      <Testimonials />
    </div>
  );
}
