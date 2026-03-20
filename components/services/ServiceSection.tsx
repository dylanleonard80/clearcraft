import { CheckCircle2 } from "lucide-react";
import type { ReactNode } from "react";

interface ServiceSectionProps {
  title: string;
  description: string;
  features: string[];
  stat: string;
  statSource: string;
  visual: ReactNode;
  reversed?: boolean;
}

export default function ServiceSection({
  title,
  description,
  features,
  stat,
  statSource,
  visual,
  reversed = false,
}: ServiceSectionProps) {
  return (
    <section className="anim-blur-in mb-24 md:mb-32">
      <div
        className={`grid md:grid-cols-2 gap-12 md:gap-16 items-center ${
          reversed ? "md:[direction:rtl] md:[&>*]:[direction:ltr]" : ""
        }`}
      >
        {/* Text */}
        <div>
          <h2 className="text-3xl md:text-4xl font-display font-semibold tracking-tight mb-4">
            {title}
          </h2>
          <p className="text-[#455D8A] text-lg leading-relaxed mb-8">
            {description}
          </p>
          <ul className="space-y-3 mb-8">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-3 text-[#1E396A]">
                <CheckCircle2 className="w-5 h-5 text-[#294270] mt-0.5 flex-shrink-0" />
                <span className="text-[15px]">{f}</span>
              </li>
            ))}
          </ul>
          <div className="inline-flex items-center gap-3 bg-[#294270]/5 border border-[#294270]/10 rounded-2xl px-5 py-3">
            <span className="text-xl font-display font-semibold text-[#294270]">
              {stat}
            </span>
            <span className="text-sm text-[#455D8A]">&mdash; {statSource}</span>
          </div>
        </div>

        {/* Visual */}
        <div>{visual}</div>
      </div>
    </section>
  );
}
