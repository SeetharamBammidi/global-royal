import Hhome from "@/components/Hhome";
import About from "@/components/About";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import Team from "@/components/Team";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import Stats from "@/components/Stats";
import { buildMetadata } from "@/data/seo";

export const metadata = buildMetadata("home");

export default function Home() {
  return (
    <>
      <Hhome />
      <About />
      <Services />
      <WhyUs />
      <Team />
      <Testimonials />
      <Faq />
      <Stats />
    </>
  );
}