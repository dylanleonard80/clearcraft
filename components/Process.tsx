import { Search, Palette, Rocket } from "lucide-react";

const steps = [
  {
    num: "01",
    Icon: Search,
    title: "Discovery & Strategy",
    description:
      "We learn your business, your market, and your goals to define a clear digital strategy and site structure.",
    delay: undefined,
  },
  {
    num: "02",
    Icon: Palette,
    title: "Design & Build",
    description:
      "We design and build your website with clean UX, strong messaging, and full SEO foundations — fast.",
    delay: "0.1s",
  },
  {
    num: "03",
    Icon: Rocket,
    title: "Launch & Optimize",
    description:
      "Your site goes live with GA4, Search Console, local SEO, and tracking in place. From there, we can layer on automation, ongoing SEO, or digital strategy support.",
    delay: "0.2s",
  },
];

export default function Process() {
  return (
    <section className="mb-32 flex flex-col md:flex-row gap-12">
      {/* Left sticky sidebar */}
      <div className="md:w-1/3 sticky top-32 self-start">
        <h2 className="text-5xl font-display font-semibold leading-tight mb-6">
          How we work.
        </h2>
        <p className="text-[#86868b] text-lg leading-relaxed mb-8">
          No bloat. No unnecessary complexity. Just a focused team that builds digital systems you&apos;ll actually use and be proud of.
        </p>
        <a
          href="#"
          className="inline-flex items-center gap-2 bg-[#294270] text-white px-6 py-3 rounded-full font-medium hover:bg-[#1E396A] transition-colors"
        >
          Our Process
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </div>

      {/* Right column */}
      <div className="md:w-2/3 flex flex-col gap-6">
        {steps.map((step) => (
          <div
            key={step.num}
            className="anim-list-item group bg-white border border-gray-100 p-8 rounded-3xl transition-all duration-500 hover:border-gray-300 hover:shadow-lg"
            style={step.delay ? { animationDelay: step.delay } : undefined}
          >
            {/* Top row */}
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-[rgba(41,66,112,0.1)] text-[#294270] rounded-full flex items-center justify-center text-sm font-semibold font-display">
                {step.num}
              </div>
              <step.Icon className="w-5 h-5 text-gray-300 transition-colors duration-500 group-hover:text-black" />
            </div>

            {/* Text */}
            <h3 className="text-2xl font-display font-medium mb-2">{step.title}</h3>
            <p className="text-[#86868b] leading-relaxed">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
