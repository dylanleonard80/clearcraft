export default function Philosophy() {
  return (
    <section className="mb-32 py-24 px-8 md:px-20 bg-[#07122F] rounded-[40px] relative overflow-hidden text-center anim-scale-reveal">
      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-800/30 via-[#07122F] to-[#07122F]" />

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto">
        <p className="text-[#86868b] text-sm tracking-widest uppercase mb-8">
          OUR PHILOSOPHY
        </p>
        <h3 className="text-4xl md:text-5xl font-display font-semibold leading-tight mb-6">
          <span className="text-white">We don&apos;t just design websites.</span>
          <br />
          <span className="bg-clip-text bg-gradient-to-r from-[#294270] to-[#455D8A] text-transparent">
            We build digital infrastructure.
          </span>
        </h3>
        <p className="text-gray-400 text-lg md:text-xl leading-relaxed">
          Every website we build is backed by strategy, SEO, and systems thinking. We combine
          clean design with practical automation to create digital presences that don&apos;t just
          look sharp &mdash; they actually work for your business.
        </p>
      </div>
    </section>
  );
}
