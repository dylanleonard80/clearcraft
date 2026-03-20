"use client";

import { ArrowRight, ArrowLeft, Globe, Search, Zap, BarChart3 } from "lucide-react";
import { useRef, useEffect } from "react";

const projects = [
  {
    title: "AIP Industrial",
    category: "Home Services",
    year: "2024",
    services: ["Custom Website", "Local SEO", "Google Business"],
    stats: { label: "Organic Traffic", value: "+140%", period: "in 90 days" },
    color: "from-[#294270] to-[#07122F]",
    icon: Globe,
  },
  {
    title: "Meridian Law",
    category: "Professional Services",
    year: "2025",
    services: ["Web Design", "Automation", "Lead System"],
    stats: { label: "Lead Response Time", value: "< 2 min", period: "automated" },
    color: "from-[#1E396A] to-[#294270]",
    icon: Zap,
  },
  {
    title: "Summit Roofing",
    category: "Construction",
    year: "2025",
    services: ["Website Rebuild", "SEO Strategy", "Analytics"],
    stats: { label: "Page Speed Score", value: "98", period: "from 34" },
    color: "from-[#455D8A] to-[#1E396A]",
    icon: BarChart3,
  },
  {
    title: "Brightpath Wellness",
    category: "Healthcare",
    year: "2024",
    services: ["Website", "Booking System", "Local SEO"],
    stats: { label: "Monthly Bookings", value: "+85%", period: "first quarter" },
    color: "from-[#294270] to-[#455D8A]",
    icon: Search,
  },
];

export default function SelectedWork() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const checkScroll = () => {}; // reserved for future use

  useEffect(() => {
    checkScroll();
  }, []);

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.querySelector<HTMLElement>("[data-card]")?.offsetWidth ?? 400;
    el.scrollBy({ left: dir === "right" ? cardWidth + 24 : -(cardWidth + 24), behavior: "smooth" });
  };

  return (
    <div className="mt-32 mb-44">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(41,66,112,0.08)] border border-[rgba(41,66,112,0.12)] text-[#294270] text-[11px] font-medium mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#294270]" />
            Portfolio
          </div>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight font-display text-[#1E396A]">
            Selected Work
          </h2>
        </div>
        {/* Navigation arrows */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => scroll("left")}
            className="w-10 h-10 rounded-full border border-[#E2E6EE] flex items-center justify-center text-[#294270] hover:bg-[#294270] hover:text-white hover:border-[#294270] transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="w-10 h-10 rounded-full border border-[#E2E6EE] flex items-center justify-center text-[#294270] hover:bg-[#294270] hover:text-white hover:border-[#294270] transition-all"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
      <p className="text-lg text-[#455D8A] font-medium mb-12 max-w-xl">
        Real results for real businesses. Here&apos;s a look at recent projects
        we&apos;ve delivered.
      </p>

      {/* Horizontal Scroll Carousel */}
      <div className="relative">
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4 -mx-6 px-6"
        >
          {projects.map((project) => {
            const Icon = project.icon;
            return (
              <div
                key={project.title}
                data-card
                className="group relative rounded-[28px] overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-2xl hover:shadow-[#294270]/10 hover:-translate-y-1 flex-shrink-0 w-[85vw] md:w-[520px] snap-start"
              >
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color}`} />

                {/* Subtle grid pattern */}
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                  }}
                />

                {/* Content */}
                <div className="relative z-10 p-8 md:p-10 flex flex-col min-h-[400px]">
                  {/* Top row */}
                  <div className="flex items-center justify-between mb-auto">
                    <span className="text-white/50 text-[11px] uppercase tracking-widest font-medium">
                      {project.category}
                    </span>
                    <span className="text-white/50 text-[11px] uppercase tracking-widest font-medium">
                      {project.year}
                    </span>
                  </div>

                  {/* Center: stat highlight */}
                  <div className="flex items-center justify-center my-8">
                    <div className="text-center">
                      <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:bg-white/15 transition-all duration-500">
                        <Icon className="w-6 h-6 text-white/80" />
                      </div>
                      <div className="text-4xl md:text-5xl font-display font-semibold text-white tracking-tight mb-1">
                        {project.stats.value}
                      </div>
                      <div className="text-white/50 text-xs font-medium">
                        {project.stats.label} &middot; {project.stats.period}
                      </div>
                    </div>
                  </div>

                  {/* Bottom */}
                  <div className="mt-auto">
                    {/* Service pills */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.services.map((s) => (
                        <span
                          key={s}
                          className="px-3 py-1 rounded-full bg-white/10 border border-white/10 text-white/70 text-[11px] font-medium"
                        >
                          {s}
                        </span>
                      ))}
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl md:text-3xl font-semibold text-white tracking-tight font-display">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Scroll indicator dots */}
      <div className="flex justify-center gap-2 mt-8">
        {projects.map((project, i) => (
          <button
            key={project.title}
            onClick={() => {
              const el = scrollRef.current;
              if (!el) return;
              const card = el.querySelectorAll<HTMLElement>("[data-card]")[i];
              card?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
            }}
            className="w-2 h-2 rounded-full bg-[#E2E6EE] hover:bg-[#294270] transition-colors"
            aria-label={`Go to ${project.title}`}
          />
        ))}
      </div>
    </div>
  );
}
