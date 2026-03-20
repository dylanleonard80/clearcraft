import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PlatformCaps from "@/components/PlatformCaps";
import ServiceSprint from "@/components/ServiceSprint";
import SelectedWork from "@/components/SelectedWork";
import LogoMarquee from "@/components/LogoMarquee";
import Philosophy from "@/components/Philosophy";
import Capabilities from "@/components/Capabilities";
import Process from "@/components/Process";
import Pricing from "@/components/Pricing";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 w-full pt-[80px]">
        <div className="md:px-8 md:py-20 max-w-7xl mr-auto ml-auto pt-12 pr-6 pb-12 pl-6">
          <Hero />
          <PlatformCaps />
          <ServiceSprint />
          <SelectedWork />
          <LogoMarquee />
          <Philosophy />
          <Capabilities />
          <Process />
          <Pricing />
          <footer className="md:mt-32 mt-24 pb-44">
            <CTASection />
            <Footer />
          </footer>
        </div>
      </main>
    </>
  );
}
