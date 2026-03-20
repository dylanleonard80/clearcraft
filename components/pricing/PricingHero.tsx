export default function PricingHero() {
  return (
    <section className="anim-blur-in text-center mb-24 md:mb-32">
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#294270]/5 border border-[#294270]/10 text-sm text-[#455D8A] mb-8">
        <span className="w-1.5 h-1.5 rounded-full bg-[#294270]" />
        Pricing
      </div>
      <h1 className="text-5xl md:text-7xl font-display font-semibold tracking-tight mb-6">
        Simple, Transparent Pricing
      </h1>
      <p className="text-[#455D8A] text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
        No hidden fees. No surprise invoices. Every project is scoped and quoted
        after a free consultation &mdash; so you know exactly what you&rsquo;re paying for.
      </p>
    </section>
  );
}
