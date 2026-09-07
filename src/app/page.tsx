import Nav from "@/components/ui/Nav";
import Preloader from "@/components/ui/Preloader";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import Split from "@/components/sections/Split";
import Features from "@/components/sections/Features";
import Stats from "@/components/sections/Stats";
import Process from "@/components/sections/Process";
import Quote from "@/components/sections/Quote";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Preloader />
      <ScrollProgress />
      <Nav />
      <main id="top">
        <Hero />
        <Marquee />
        <Split />
        <Features />
        <Stats />
        <Process />
        <Quote />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
