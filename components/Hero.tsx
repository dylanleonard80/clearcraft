import HeroDashboard from "./HeroDashboard";

export default function Hero() {
  return (
    <div id="hero-scroll-track" className="relative z-10 w-full" style={{ height: "250vh", marginBottom: "8rem" }}>
      <div className="sticky flex flex-col overflow-visible w-full h-screen top-0 items-center justify-center">
        {/* Background fade */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-transparent to-[#FDFDFD]/80" />

        {/* Title Group */}
        <div className="flex flex-col z-20 transition-all duration-300 origin-center text-center mb-8 relative items-center" id="hero-title-group">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(41,66,112,0.1)] border border-[rgba(41,66,112,0.2)] text-[#294270] text-[11px] font-medium mb-8 anim-hero backdrop-blur-sm shadow-sm">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#294270] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#294270]" />
            </span>
            <span>Now accepting new clients</span>
          </div>
          <h1 className="md:text-8xl leading-[1] overflow-visible text-5xl font-semibold text-[#1E396A] tracking-tight font-display mb-6">
            <span className="clip-text-parent block py-8 overflow-visible leading-[1.2]">
              <span className="clip-text-child block text-hero-animated overflow-visible">
                Thoughtful design.
              </span>
            </span>
            <span className="clip-text-parent">
              <span className="clip-text-child block delay-1 text-hero-animated-secondary">
                Intelligent systems.
              </span>
            </span>
          </h1>
          <p className="text-xl text-[#86868b] max-w-2xl leading-relaxed anim-hero delay-200 font-medium">
            We build clean, modern websites and intelligent business systems
            that help growing companies look sharper and operate smarter.
          </p>
        </div>

        {/* 3D Dashboard */}
        <HeroDashboard />
      </div>
    </div>
  );
}
