import { Maximize2, Lock, Star, MapPin, Phone, Mail, ArrowRight, Zap, Clock, CheckCircle2 } from "lucide-react";

export default function PlatformCaps() {
  return (
    <div className="anim-blur-in">
      {/* Section Header */}
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-semibold tracking-tight font-display mb-4">
          Everything your business needs to{" "}
          <span className="text-gray-400">grow online.</span>
        </h2>
        <p className="text-[#86868b] text-lg max-w-2xl mx-auto leading-relaxed">
          From a clean, modern website to intelligent automations and SEO — we handle the digital side so you can focus on running your business.
        </p>
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-3 gap-6" style={{ minHeight: 560 }}>
        {/* Left Card — Website & Lead Generation */}
        <div className="md:col-span-2 bg-white rounded-[32px] border border-gray-100/80 p-8 md:p-10 overflow-hidden group relative">
          {/* Gradient mesh background */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-[#294270]/10 blur-[80px]" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#455D8A]/10 blur-[80px]" />
            <div className="absolute top-[30%] right-[20%] w-[40%] h-[40%] rounded-full bg-[#294270]/5 blur-[60px]" />
          </div>

          {/* Header */}
          <div className="relative z-10 flex items-start justify-between mb-8">
            <h3 className="text-xl font-semibold tracking-tight max-w-sm">
              Websites that convert visitors into customers.
            </h3>
            <button className="p-2 rounded-xl hover:bg-gray-100 transition-colors">
              <Maximize2 className="w-4 h-4 text-gray-400" />
            </button>
          </div>

          {/* Mockups Container */}
          <div className="relative z-10 flex items-end gap-6 mt-8">
            {/* Phone Mockup — Google Business Reviews */}
            <div
              className="rotate-mockup relative flex-shrink-0 transition-transform duration-700 ease-out"
              style={{
                width: 240,
                transform: "rotate(-3deg)",
              }}
            >
              <div className="bg-white rounded-[40px] border-[6px] border-[#1E396A] overflow-hidden shadow-2xl">
                {/* Dynamic Island */}
                <div className="flex justify-center pt-3 pb-2 bg-white">
                  <div className="w-20 h-6 bg-[#1E396A] rounded-full" />
                </div>

                {/* Phone Content — Local Business Card */}
                <div className="px-5 pb-6">
                  <div className="flex items-center gap-2 mb-3 mt-2">
                    <MapPin className="w-4 h-4 text-[#294270]" />
                    <span className="text-xs font-medium text-[#1E396A]">Google Business</span>
                  </div>

                  <div className="flex items-center gap-1 mb-1">
                    <span className="text-lg font-bold text-[#1E396A]">4.9</span>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 mb-4">127 reviews</p>

                  <div className="space-y-2.5 mb-5">
                    <div className="bg-gray-50 rounded-xl p-3">
                      <div className="flex gap-0.5 mb-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-2.5 h-2.5 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <p className="text-[11px] text-gray-600 leading-relaxed">
                        &ldquo;Best investment we made. Leads doubled in the first month.&rdquo;
                      </p>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-3">
                      <div className="flex gap-0.5 mb-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-2.5 h-2.5 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <p className="text-[11px] text-gray-600 leading-relaxed">
                        &ldquo;Professional, fast, and the site looks incredible.&rdquo;
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-[#1E396A] text-white text-xs font-medium rounded-2xl">
                      <Phone className="w-3 h-3" />
                      Call
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-gray-100 text-[#1E396A] text-xs font-medium rounded-2xl">
                      <MapPin className="w-3 h-3" />
                      Directions
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Web Mockup — Client Website with Lead Form */}
            <div className="hidden md:block flex-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-700 ease-out">
              <div className="bg-white rounded-tl-[24px] border border-gray-200 overflow-hidden shadow-lg">
                {/* Browser Chrome */}
                <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 border-b border-gray-100">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                  </div>
                  <div className="flex-1 flex justify-center">
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-white rounded-md text-[11px] text-gray-400 border border-gray-100">
                      <Lock className="w-3 h-3" />
                      yourbusiness.com
                    </div>
                  </div>
                </div>

                {/* Website Content — Lead Capture */}
                <div className="p-6">
                  <div className="mb-5">
                    <h4 className="text-sm font-bold text-[#1E396A] mb-1">Get a Free Consultation</h4>
                    <p className="text-[11px] text-gray-400">Fill out the form and we&apos;ll be in touch within 24 hours.</p>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-[10px] font-medium text-gray-500 mb-1">Full Name</label>
                      <div className="w-full h-8 bg-gray-50 rounded-lg border border-gray-200 px-3 flex items-center text-xs text-gray-400">
                        John Smith
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] font-medium text-gray-500 mb-1">Email</label>
                        <div className="w-full h-8 bg-gray-50 rounded-lg border border-gray-200 px-3 flex items-center text-xs text-gray-400">
                          <Mail className="w-3 h-3 mr-1.5" />
                          john@co.com
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] font-medium text-gray-500 mb-1">Phone</label>
                        <div className="w-full h-8 bg-gray-50 rounded-lg border border-gray-200 px-3 flex items-center text-xs text-gray-400">
                          <Phone className="w-3 h-3 mr-1.5" />
                          (555) 123-4567
                        </div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-medium text-gray-500 mb-1">What do you need help with?</label>
                      <div className="w-full h-16 bg-gray-50 rounded-lg border border-gray-200 px-3 pt-2 text-xs text-gray-400">
                        I need a new website for my business...
                      </div>
                    </div>
                    <button className="w-full py-2.5 bg-[#1E396A] text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2">
                      Request a Quote
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Card — Automation & Systems */}
        <div
          className="md:col-span-1 rounded-[32px] p-8 md:p-10 overflow-hidden group relative flex flex-col"
          style={{
            background:
              "linear-gradient(180deg, #fbfbfd 0%, rgba(41,66,112,0.05) 50%, rgba(41,66,112,0.15) 100%)",
          }}
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <h3 className="text-xl font-semibold tracking-tight">
              Automations that work while you sleep.
            </h3>
            <button className="p-2 rounded-xl hover:bg-gray-100 transition-colors">
              <Maximize2 className="w-4 h-4 text-gray-400" />
            </button>
          </div>

          {/* Workflow Steps */}
          <div className="space-y-3 mb-6">
            {[
              { icon: Mail, label: "New Lead Submitted", time: "Just now", active: true },
              { icon: Zap, label: "Auto-Reply Sent", time: "2s later", active: true },
              { icon: CheckCircle2, label: "Added to CRM", time: "5s later", active: true },
              { icon: Clock, label: "Follow-Up Scheduled", time: "1 day", active: false },
            ].map((step, i) => (
              <div key={i} className="relative">
                <div className={`lift-card flex items-center gap-3 bg-white rounded-xl p-3.5 shadow-sm border ${step.active ? "border-[#294270]/20" : "border-gray-100"} transition-transform duration-700 ease-out`}>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${step.active ? "bg-[#294270]/10" : "bg-gray-50"}`}>
                    <step.icon className={`w-4 h-4 ${step.active ? "text-[#294270]" : "text-gray-400"}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-[#1E396A] truncate">{step.label}</p>
                    <p className="text-[10px] text-gray-400">{step.time}</p>
                  </div>
                  {step.active && (
                    <div className="w-2 h-2 rounded-full bg-green-400 flex-shrink-0" />
                  )}
                </div>
                {i < 3 && (
                  <div className="flex justify-center">
                    <div className="w-px h-3 bg-gray-200" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="mt-auto grid grid-cols-2 gap-3">
            <div className="bg-white/60 rounded-xl p-3.5 border border-white/80">
              <p className="text-xs text-gray-400 mb-0.5">Hours Saved / Week</p>
              <p className="text-2xl font-bold tracking-tight text-[#1E396A]">12+</p>
            </div>
            <div className="bg-white/60 rounded-xl p-3.5 border border-white/80">
              <p className="text-xs text-gray-400 mb-0.5">Response Time</p>
              <p className="text-2xl font-bold tracking-tight text-[#1E396A]">&lt;2s</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
