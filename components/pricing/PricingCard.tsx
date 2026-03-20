import { ArrowRight, CheckCircle2 } from "lucide-react";

const included = [
  "Custom design tailored to your brand",
  "Fully responsive across all devices",
  "Basic SEO setup & meta structure",
  "GA4 + Google Search Console integration",
  "2 rounds of revisions",
  "30-day post-launch support",
];

export default function PricingCard() {
  return (
    <section className="anim-blur-in mb-24 md:mb-32">
      <div className="max-w-2xl mx-auto">
        <div className="pricing-card group relative bg-white p-10 md:p-14 rounded-[32px] shadow-sm border border-gray-100 hover:border-gray-200 overflow-hidden">
          {/* Hover glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

          <div className="relative z-10">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#86868b] mb-4">
              Projects starting at
            </p>
            <div className="mb-6">
              <span className="text-6xl md:text-7xl font-display font-bold text-[#1E396A]">
                $1,000
              </span>
            </div>
            <p className="text-[#86868b] text-base leading-relaxed mb-8 max-w-md">
              Every project includes a core set of deliverables. Final pricing
              is based on complexity, determined after a free consultation.
            </p>

            {/* What's included */}
            <div className="mb-10">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#455D8A] mb-4">
                What&rsquo;s included
              </p>
              <ul className="space-y-3">
                {included.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#294270] flex-shrink-0" />
                    <span className="text-sm text-[#1E396A]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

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
