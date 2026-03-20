import { ArrowRight } from "lucide-react";

export default function Pricing() {
  return (
    <section className="mb-12">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-4xl tracking-tight font-display font-semibold mb-4">
          Simple Pricing
        </h2>
        <p className="text-[#86868b] text-lg mb-10">
          Every project is different. We&apos;ll scope yours after a quick consultation.
        </p>

        <div className="pricing-card group relative bg-white p-10 md:p-12 rounded-[30px] shadow-sm border border-gray-100 hover:border-gray-200 overflow-hidden text-left">
          {/* Hover glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

          <div className="relative z-10">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#86868b] mb-4">
              Projects starting at
            </p>
            <div className="mb-6">
              <span className="text-6xl md:text-7xl font-display font-bold text-[#1E396A]">$1,000</span>
            </div>
            <p className="text-[#86868b] text-base leading-relaxed mb-8 max-w-md">
              Websites, automations, and digital strategy — tailored to your business. Final pricing is based on scope, determined after a free consultation.
            </p>
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 py-3.5 px-8 bg-[#1E396A] text-white rounded-full font-medium transition-all duration-300 hover:bg-[#294270] hover:scale-105 hover:shadow-lg hover:shadow-[#294270]/25"
            >
              Book a Free Consultation
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
