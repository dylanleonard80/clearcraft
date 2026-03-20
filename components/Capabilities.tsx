import { Heart, LayoutDashboard, Code, Activity } from "lucide-react";

const cards = [
  {
    num: "01",
    Icon: Heart,
    title: "Web Design",
    description:
      "Clean, modern, conversion-focused websites built for speed, trust, and lead generation.",
  },
  {
    num: "02",
    Icon: LayoutDashboard,
    title: "SEO & Local Search",
    description:
      "On-page SEO, technical SEO, Google Business Profile, and local search strategy built into every project.",
  },
  {
    num: "03",
    Icon: Code,
    title: "AI & Automation",
    description:
      "Practical AI workflows, lead response systems, and process automation that reduce manual work and save time.",
  },
  {
    num: "04",
    Icon: Activity,
    title: "Digital Strategy",
    description:
      "Strategic guidance on positioning, digital channels, lead flow, and what systems are actually worth implementing.",
  },
];

export default function Capabilities() {
  return (
    <section className="mb-32 flex flex-col lg:flex-row gap-12 lg:gap-24">
      {/* Left sticky sidebar */}
      <div className="lg:w-1/3 lg:sticky lg:top-32 lg:self-start">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100/80 mb-6">
          <span className="w-2 h-2 rounded-full bg-[#294270]" />
          <span className="text-xs font-medium tracking-widest uppercase text-[#1E396A]">
            Our Expertise
          </span>
        </div>
        <h2 className="text-4xl md:text-5xl font-semibold font-display leading-tight mb-6">
          Full-service digital capabilities.
        </h2>
        <p className="text-[#86868b] text-lg leading-relaxed mb-8">
          From web design to AI automation, we cover every layer of your digital presence and business operations.
        </p>
        <a
          href="#"
          className="group inline-flex items-center gap-2 text-[#1E396A] font-medium hover:gap-3 transition-all"
        >
          View All Services
          <svg
            className="w-4 h-4 transition-transform group-hover:translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </div>

      {/* Right grid */}
      <div className="lg:w-2/3 grid md:grid-cols-2 gap-6 anim-stagger-grid">
        {cards.map((card) => (
          <div
            key={card.num}
            className="group relative p-8 bg-white rounded-[32px] border border-gray-100 transition-all duration-500 hover:border-gray-300/60 hover:shadow-xl hover:-translate-y-1"
          >
            {/* Big number */}
            <span className="absolute top-6 right-8 text-6xl font-display font-bold text-gray-100 opacity-10 transition-opacity duration-500 group-hover:opacity-100 select-none">
              {card.num}
            </span>

            {/* Icon */}
            <div className="w-12 h-12 rounded-2xl bg-[#FDFDFD] flex items-center justify-center mb-6 transition-colors duration-500 group-hover:bg-[#1E396A] group-hover:text-white">
              <card.Icon className="w-5 h-5" />
            </div>

            {/* Text */}
            <h3 className="text-xl font-display font-semibold mb-2">{card.title}</h3>
            <p className="text-[#86868b] leading-relaxed">{card.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
