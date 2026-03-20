export default function ServiceSprint() {
  return (
    <div className="anim-blur-in mt-32">
      <div className="bg-white rounded-[48px] border border-gray-100 shadow-sm overflow-hidden">
        <div className="grid lg:grid-cols-2 lg:gap-24 p-8 md:p-12 lg:p-16">
          {/* Left Column: Timeline */}
          <div className="relative md:h-[540px] bg-[#F9FAFB] rounded-[32px] overflow-hidden mb-10 lg:mb-0 p-8 md:p-10 flex flex-col justify-center">
            {/* Timeline */}
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-[19px] top-6 bottom-6 w-px bg-gradient-to-b from-[#294270] via-[#455D8A] to-[#E2E6EE]" />

              <div className="space-y-8">
                {[
                  { day: "Day 1–2", title: "Discovery", desc: "Goals, audience, brand direction", icon: "💬", active: true },
                  { day: "Day 3–5", title: "Design", desc: "Wireframes & visual mockups", icon: "🎨", active: true },
                  { day: "Day 6–11", title: "Build", desc: "Development, SEO, integrations", icon: "⚡", active: true },
                  { day: "Day 12–13", title: "Review", desc: "Revisions & final polish", icon: "🔍", active: false },
                  { day: "Day 14", title: "Launch", desc: "Go live + analytics setup", icon: "🚀", active: false },
                ].map((step, i) => (
                  <div key={i} className="relative flex items-start gap-5 pl-1">
                    {/* Node */}
                    <div className={`relative z-10 w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-lg shadow-sm ${
                      step.active
                        ? "bg-white border-2 border-[#294270]"
                        : "bg-white border border-gray-200"
                    }`}>
                      {step.icon}
                    </div>

                    {/* Content */}
                    <div className="pt-1">
                      <span className="text-[10px] font-semibold tracking-widest uppercase text-[#455D8A]">
                        {step.day}
                      </span>
                      <h4 className="text-base font-semibold text-[#1E396A] mt-0.5">{step.title}</h4>
                      <p className="text-sm text-gray-400">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Text Content */}
          <div className="flex flex-col justify-center">
            <span className="inline-block self-start px-4 py-1.5 rounded-full bg-gray-100 text-sm text-gray-600 font-medium mb-6">
              (01) How We Deliver
            </span>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight font-display mb-6">
              Websites that drive results.
            </h2>

            <p className="text-[#86868b] text-lg leading-relaxed mb-10">
              Our streamlined process takes you from kickoff to a fully launched, SEO-ready website in as little as two weeks. Every site comes with built-in tracking, local SEO, and a foundation designed to generate leads.
            </p>

            {/* 2x2 Feature Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" className="flex-shrink-0 mt-0.5">
                  <circle cx="11" cy="11" r="10" stroke="#3b82f6" strokeWidth="1.5" fill="none" />
                  <path d="M7 11l3 3 5-6" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div>
                  <p className="font-semibold text-[#1E396A]">~14 Days</p>
                  <p className="text-sm text-[#86868b]">Kickoff to launch</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" className="flex-shrink-0 mt-0.5">
                  <circle cx="11" cy="11" r="10" stroke="#3b82f6" strokeWidth="1.5" fill="none" />
                  <path d="M7 11l3 3 5-6" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div>
                  <p className="font-semibold text-[#1E396A]">SEO-Ready</p>
                  <p className="text-sm text-[#86868b]">Every site, every time</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" className="flex-shrink-0 mt-0.5">
                  <circle cx="11" cy="11" r="10" stroke="#3b82f6" strokeWidth="1.5" fill="none" />
                  <path d="M7 11l3 3 5-6" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div>
                  <p className="font-semibold text-[#1E396A]">Local & Growing</p>
                  <p className="text-sm text-[#86868b]">Businesses we serve</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" className="flex-shrink-0 mt-0.5">
                  <circle cx="11" cy="11" r="10" stroke="#3b82f6" strokeWidth="1.5" fill="none" />
                  <path d="M7 11l3 3 5-6" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div>
                  <p className="font-semibold text-[#1E396A]">Full Tracking</p>
                  <p className="text-sm text-[#86868b]">GA4 + Search Console built in</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
