import { Lock, ArrowRight, Mail, Zap, CheckCircle2, Clock, Search, BarChart3, TrendingUp, GitBranch, Target, Layers } from "lucide-react";
import Navbar from "@/components/Navbar";
import ServicesHero from "@/components/services/ServicesHero";
import ServiceSection from "@/components/services/ServiceSection";
import IndustriesRow from "@/components/services/IndustriesRow";
import FAQ from "@/components/services/FAQ";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

function BrowserMockup() {
  return (
    <div className="bg-white rounded-[24px] border border-gray-100 overflow-hidden shadow-lg">
      {/* Browser chrome */}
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
      {/* Page content */}
      <div className="p-6">
        <div className="h-6 w-32 bg-[#1E396A] rounded mb-3" />
        <div className="h-3 w-full bg-gray-100 rounded mb-2" />
        <div className="h-3 w-4/5 bg-gray-100 rounded mb-6" />
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="h-20 bg-[#294270]/5 rounded-xl border border-[#294270]/10 flex items-center justify-center">
            <BarChart3 className="w-6 h-6 text-[#294270]" />
          </div>
          <div className="h-20 bg-[#294270]/5 rounded-xl border border-[#294270]/10 flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-[#294270]" />
          </div>
          <div className="h-20 bg-[#294270]/5 rounded-xl border border-[#294270]/10 flex items-center justify-center">
            <Target className="w-6 h-6 text-[#294270]" />
          </div>
        </div>
        <div className="flex gap-3">
          <div className="h-8 flex-1 bg-[#1E396A] rounded-lg" />
          <div className="h-8 w-24 bg-gray-100 rounded-lg" />
        </div>
      </div>
    </div>
  );
}

function SearchMockup() {
  return (
    <div className="bg-white rounded-[24px] border border-gray-100 overflow-hidden shadow-lg p-6">
      {/* Search bar */}
      <div className="flex items-center gap-2 bg-gray-50 rounded-full px-4 py-3 border border-gray-200 mb-6">
        <Search className="w-4 h-4 text-gray-400" />
        <span className="text-sm text-gray-400">your business near me</span>
      </div>
      {/* Results */}
      <div className="space-y-4">
        {[
          { title: "Your Business — Official Site", url: "yourbusiness.com", rank: "#1" },
          { title: "Your Business — Services", url: "yourbusiness.com/services", rank: "#2" },
          { title: "Your Business — Reviews", url: "yourbusiness.com/reviews", rank: "#3" },
        ].map((r) => (
          <div key={r.rank} className="flex items-start gap-3">
            <span className="text-xs font-bold text-[#294270] bg-[#294270]/5 rounded-full w-7 h-7 flex items-center justify-center flex-shrink-0 mt-0.5">
              {r.rank}
            </span>
            <div>
              <p className="text-sm font-semibold text-[#1E396A]">{r.title}</p>
              <p className="text-xs text-green-600">{r.url}</p>
              <p className="text-xs text-gray-400 mt-0.5">Professional services with 5-star reviews and fast response times...</p>
            </div>
          </div>
        ))}
      </div>
      {/* Mini chart */}
      <div className="mt-6 pt-4 border-t border-gray-100">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-[#1E396A]">Organic Traffic</span>
          <span className="text-xs text-green-600 font-medium">+140%</span>
        </div>
        <div className="flex items-end gap-1 h-12">
          {[20, 25, 22, 30, 35, 42, 38, 50, 55, 60, 70, 80].map((h, i) => (
            <div
              key={i}
              className="flex-1 bg-[#294270]/15 rounded-sm"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function AutomationMockup() {
  const steps = [
    { icon: Mail, label: "New Lead Submitted", time: "Just now", active: true },
    { icon: Zap, label: "Auto-Reply Sent", time: "< 2 min", active: true },
    { icon: CheckCircle2, label: "Added to CRM", time: "5s later", active: true },
    { icon: Clock, label: "Follow-Up Scheduled", time: "1 day", active: false },
  ];

  return (
    <div className="space-y-3">
      {steps.map((step, i) => (
        <div key={i} className="relative">
          <div
            className={`flex items-center gap-3 bg-white rounded-xl p-3.5 shadow-sm border ${
              step.active ? "border-[#294270]/20" : "border-gray-100"
            }`}
          >
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                step.active ? "bg-[#294270]/10" : "bg-gray-50"
              }`}
            >
              <step.icon
                className={`w-4 h-4 ${step.active ? "text-[#294270]" : "text-gray-400"}`}
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-[#1E396A] truncate">
                {step.label}
              </p>
              <p className="text-[10px] text-gray-400">{step.time}</p>
            </div>
            {step.active && (
              <div className="w-2 h-2 rounded-full bg-green-400 flex-shrink-0" />
            )}
          </div>
          {i < steps.length - 1 && (
            <div className="flex justify-center">
              <div className="w-px h-3 bg-gray-200" />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function StrategyMockup() {
  return (
    <div className="bg-white rounded-[24px] border border-gray-100 overflow-hidden shadow-lg p-6">
      <div className="flex items-center gap-2 mb-6">
        <Layers className="w-5 h-5 text-[#294270]" />
        <span className="text-sm font-semibold text-[#1E396A]">Growth Roadmap</span>
      </div>
      <div className="space-y-4">
        {[
          { phase: "Phase 1", label: "Brand Audit & Positioning", progress: 100 },
          { phase: "Phase 2", label: "Channel Strategy", progress: 100 },
          { phase: "Phase 3", label: "Lead Flow Mapping", progress: 65 },
          { phase: "Phase 4", label: "Scale & Optimize", progress: 20 },
        ].map((p) => (
          <div key={p.phase}>
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-[#294270] bg-[#294270]/5 px-2 py-0.5 rounded-full">
                  {p.phase}
                </span>
                <span className="text-xs font-medium text-[#1E396A]">{p.label}</span>
              </div>
              <span className="text-[10px] text-[#455D8A]">{p.progress}%</span>
            </div>
            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#294270] rounded-full"
                style={{ width: `${p.progress}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      {/* KPIs */}
      <div className="grid grid-cols-2 gap-3 mt-6 pt-4 border-t border-gray-100">
        <div className="bg-[#294270]/5 rounded-xl p-3 text-center">
          <p className="text-lg font-bold text-[#1E396A]">+85%</p>
          <p className="text-[10px] text-[#455D8A]">Monthly Bookings</p>
        </div>
        <div className="bg-[#294270]/5 rounded-xl p-3 text-center">
          <p className="text-lg font-bold text-[#1E396A]">3.2x</p>
          <p className="text-[10px] text-[#455D8A]">Lead Quality</p>
        </div>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 w-full pt-[80px]">
        <div className="md:px-8 md:py-20 max-w-7xl mr-auto ml-auto pt-12 pr-6 pb-12 pl-6">
          <ServicesHero />

          <ServiceSection
            title="Web Design & Development"
            description="Conversion-focused websites built with modern UX principles, mobile-first design, and the performance your business deserves."
            features={[
              "Custom design tailored to your brand",
              "Responsive build for every device",
              "CMS integration for easy content updates",
              "Speed optimization & Core Web Vitals",
            ]}
            stat="98 page speed score (from 34)"
            statSource="Summit Roofing"
            visual={<BrowserMockup />}
          />

          <ServiceSection
            title="SEO & Local Search"
            description="Get found by the right people at the right time. We build organic visibility through on-page optimization, technical SEO, and local strategy."
            features={[
              "Keyword research & content strategy",
              "On-page optimization & meta structure",
              "GA4 + Google Search Console setup",
              "Google Business Profile optimization",
            ]}
            stat="+140% organic traffic in 90 days"
            statSource="AIP Industrial"
            visual={<SearchMockup />}
            reversed
          />

          <ServiceSection
            title="AI & Automation"
            description="Respond to leads instantly, sync your tools, and automate the repetitive work that slows your team down."
            features={[
              "Automated lead response systems",
              "CRM integration & data sync",
              "Follow-up sequences & nurture flows",
              "Process automation & workflow design",
            ]}
            stat="<2 min automated lead response"
            statSource="Meridian Law"
            visual={<AutomationMockup />}
          />

          <ServiceSection
            title="Digital Strategy"
            description="A clear plan for where to show up, what to say, and how to turn attention into revenue. We connect your positioning to your pipeline."
            features={[
              "Brand audit & competitive positioning",
              "Channel strategy & budget allocation",
              "Lead flow mapping & funnel design",
              "Growth roadmap with quarterly milestones",
            ]}
            stat="+85% monthly bookings"
            statSource="Brightpath Wellness"
            visual={<StrategyMockup />}
            reversed
          />

          <IndustriesRow />
          <FAQ />

          <footer className="md:mt-32 mt-24 pb-44">
            <CTASection />
            <Footer />
          </footer>
        </div>
      </main>
    </>
  );
}
