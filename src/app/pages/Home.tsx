import { Hero } from "../components/home/Hero";
import { Services } from "../components/home/Services";
import { FeaturedSolutions } from "../components/home/FeaturedSolutions";
import { WhyChooseUs } from "../components/home/WhyChooseUs";
import { Process } from "../components/home/Process";
import { Industries } from "../components/home/Industries";
import { Testimonials } from "../components/home/Testimonials";
import { Stats } from "../components/home/Stats";
import { FinalCTA } from "../components/home/FinalCTA";

export function Home() {
  return (
    <div className="overflow-hidden">
      <Hero />
      <Services />
      <FeaturedSolutions />
      <WhyChooseUs />
      <Process />
      <Industries />
      <Testimonials />
      <Stats />
      <FinalCTA />
    </div>
  );
}
