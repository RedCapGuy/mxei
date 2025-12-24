import Hero from "../components/Hero";
import MissionVision from "../components/MissionVision";
import Services from "../components/Services";
import Portfolio from "../components/Portfolio";
import Testimonials from "../components/Testimonials";
import Team from "../components/Team";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <MissionVision />
      <Services />
      <Portfolio />
      <Testimonials />
      <Team />
      <CTA />
      <Footer />
    </>
  );
}
