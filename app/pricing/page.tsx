import Navbar from "@/components/Navbar";
import PricingHero from "@/components/pricing/PricingHero";
import PricingCard from "@/components/pricing/PricingCard";
import ComplexityAddons from "@/components/pricing/ComplexityAddons";
import PricingFAQ from "@/components/pricing/PricingFAQ";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 w-full pt-[80px]">
        <div className="md:px-8 md:py-20 max-w-7xl mr-auto ml-auto pt-12 pr-6 pb-12 pl-6">
          <PricingHero />
          <PricingCard />
          <ComplexityAddons />
          <PricingFAQ />

          <footer className="md:mt-32 mt-24 pb-44">
            <CTASection />
            <Footer />
          </footer>
        </div>
      </main>
    </>
  );
}
