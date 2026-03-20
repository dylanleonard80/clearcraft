import { Hammer, Scale, HeartPulse, HardHat, Home, Briefcase } from "lucide-react";

const industries = [
  { icon: Hammer, label: "Home Services" },
  { icon: Scale, label: "Legal" },
  { icon: HeartPulse, label: "Healthcare" },
  { icon: HardHat, label: "Construction" },
  { icon: Home, label: "Real Estate" },
  { icon: Briefcase, label: "Consulting" },
];

export default function IndustriesRow() {
  return (
    <section className="anim-blur-in mb-24 md:mb-32 text-center">
      <h2 className="text-3xl md:text-4xl font-display font-semibold tracking-tight mb-4">
        Industries We Serve
      </h2>
      <p className="text-[#455D8A] text-lg mb-12 max-w-xl mx-auto">
        We specialize in service-based businesses ready to grow their digital footprint.
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
        {industries.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex flex-col items-center gap-3 p-6 rounded-2xl border border-gray-100 bg-white hover:border-[#294270]/20 hover:shadow-sm transition-all"
          >
            <div className="w-11 h-11 rounded-xl bg-[#294270]/5 flex items-center justify-center">
              <Icon className="w-5 h-5 text-[#294270]" />
            </div>
            <span className="text-sm font-medium text-[#1E396A]">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
