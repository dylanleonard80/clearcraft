import { ArrowRight, ArrowUp } from "lucide-react";

export default function CTASection() {
  return (
    <section className="group bg-[#07122F] rounded-[40px] p-10 md:p-20 overflow-hidden text-white shadow-2xl ring-1 ring-white/10 relative">
      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 opacity-20 mix-blend-overlay pointer-events-none"
        style={{ backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')" }}
      />

      {/* Ambient glow blobs */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-[#294270]/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-[#294270]/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex flex-col md:flex-row items-center gap-12 md:gap-20">
        {/* Left side */}
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 mb-8">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
            </span>
            Accepting new clients
          </div>

          <h2 className="text-4xl md:text-5xl font-display font-semibold leading-tight mb-6">
            <span className="text-white">Ready to sharpen</span>
            <br />
            <span className="bg-clip-text bg-gradient-to-r from-[#294270] to-[#455D8A] text-transparent">
              your digital presence?
            </span>
          </h2>

          <p className="text-gray-400 text-lg leading-relaxed mb-8">
            Whether you need a new website, smarter systems, or a complete digital
            strategy &mdash; we&apos;ll help you look sharper and operate smarter.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
            <a
              href="#"
              className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors"
            >
              Book Free Consultation
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium border border-white/15 text-white hover:bg-white/5 transition-colors"
            >
              View Pricing
            </a>
          </div>
        </div>

        {/* Right side: Glass card */}
        <div className="hidden md:block">
          <div
            className="relative w-64 h-80 rounded-3xl rotate-6 transition-transform duration-700 group-hover:rotate-3 group-hover:scale-105"
            style={{
              background: "rgba(255,255,255,0.05)",
              backdropFilter: "blur(20px)",
              ["--border-gradient" as string]: "linear-gradient(135deg, rgba(255,255,255,0.2), rgba(255,255,255,0.05))",
              ["--border-radius-before" as string]: "1.5rem",
            }}
          >
            <div className="absolute inset-0 rounded-3xl border border-white/10" />
            <div className="relative z-10 flex flex-col items-center justify-center h-full p-8">
              <div className="w-14 h-14 rounded-2xl bg-[#1E396A] border border-white/10 flex items-center justify-center mb-6">
                <ArrowUp className="w-6 h-6 text-[#294270]" />
              </div>
              <p className="text-white text-2xl font-display font-semibold mb-2">
                Let&apos;s talk
              </p>
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-400">
                BOOK A CALL
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
