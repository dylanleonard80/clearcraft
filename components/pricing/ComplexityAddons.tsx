import { FileText, ShoppingCart, Sparkles, LayoutGrid, Plug, Bot } from "lucide-react";

const addons = [
  {
    icon: FileText,
    name: "Extra Pages",
    description: "Beyond the standard 1\u20135 page site \u2014 additional pages for services, locations, or content.",
    impact: 1,
  },
  {
    icon: ShoppingCart,
    name: "E-Commerce",
    description: "Product listings, cart, checkout, and payment gateway integration.",
    impact: 3,
  },
  {
    icon: Sparkles,
    name: "Custom Animations",
    description: "Scroll-driven effects, micro-interactions, and bespoke motion design.",
    impact: 2,
  },
  {
    icon: LayoutGrid,
    name: "CMS Setup",
    description: "Blog, portfolio, or content management system so you can update pages yourself.",
    impact: 1,
  },
  {
    icon: Plug,
    name: "Third-Party Integrations",
    description: "CRM, booking systems, email marketing, or other external tools wired into your site.",
    impact: 2,
  },
  {
    icon: Bot,
    name: "AI & Automation",
    description: "Automated lead response, workflow triggers, and intelligent follow-up sequences.",
    impact: 3,
  },
];

function ImpactDots({ level }: { level: number }) {
  return (
    <div className="flex items-center gap-1.5">
      {[1, 2, 3].map((dot) => (
        <div
          key={dot}
          className={`w-2 h-2 rounded-full ${
            dot <= level ? "bg-[#294270]" : "bg-[#E2E6EE]"
          }`}
        />
      ))}
      <span className="text-[10px] text-[#455D8A] ml-1">
        {level === 1 ? "Low" : level === 2 ? "Medium" : "High"} impact
      </span>
    </div>
  );
}

export default function ComplexityAddons() {
  return (
    <section className="anim-blur-in mb-24 md:mb-32">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-display font-semibold tracking-tight mb-4">
          What Affects Your Final Price
        </h2>
        <p className="text-[#455D8A] text-lg max-w-xl mx-auto">
          Every project is different. These are the factors we&rsquo;ll discuss
          during your consultation.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
        {addons.map(({ icon: Icon, name, description, impact }) => (
          <div
            key={name}
            className="flex flex-col gap-3 p-6 rounded-2xl border border-gray-100 bg-white hover:border-[#294270]/20 hover:shadow-sm transition-all"
          >
            <div className="w-10 h-10 rounded-xl bg-[#294270]/5 flex items-center justify-center">
              <Icon className="w-5 h-5 text-[#294270]" />
            </div>
            <h3 className="text-sm font-semibold text-[#1E396A]">{name}</h3>
            <p className="text-sm text-[#455D8A] leading-relaxed flex-1">
              {description}
            </p>
            <ImpactDots level={impact} />
          </div>
        ))}
      </div>
    </section>
  );
}
