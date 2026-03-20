"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How long does a website project take?",
    a: "Most website projects take 3\u20136 weeks from kickoff to launch, depending on scope and complexity. We\u2019ll give you a clear timeline during your consultation.",
  },
  {
    q: "What\u2019s included in the starting price?",
    a: "Our starter package includes custom design, responsive development, basic SEO setup, CMS integration, and a 30-day post-launch support window.",
  },
  {
    q: "Do you offer revisions?",
    a: "Yes. Every project includes two rounds of revisions baked into the timeline. Additional rounds are available at a flat hourly rate.",
  },
  {
    q: "Do you handle hosting and maintenance?",
    a: "We can. We offer managed hosting and monthly maintenance plans that cover updates, backups, security patches, and performance monitoring.",
  },
  {
    q: "What platforms and tech do you build with?",
    a: "We primarily build with Next.js, Tailwind CSS, and headless CMS tools like Sanity or WordPress. We choose the stack that best fits your goals.",
  },
  {
    q: "Can you help with an existing website?",
    a: "Absolutely. We offer redesigns, performance audits, and incremental improvements for sites that need a refresh without starting from scratch.",
  },
  {
    q: "How does the consultation work?",
    a: "It\u2019s a free 30-minute call where we learn about your business, discuss goals, and outline a recommended approach \u2014 no obligations.",
  },
  {
    q: "Do you work with businesses outside your listed industries?",
    a: "Yes. While we specialize in service-based businesses, our process adapts to any industry. If you have a growth-oriented mindset, we\u2019re a good fit.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="anim-blur-in mb-24 md:mb-32">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-display font-semibold tracking-tight mb-4">
          Frequently Asked Questions
        </h2>
        <p className="text-[#455D8A] text-lg max-w-xl mx-auto">
          Everything you need to know before getting started.
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-3">
        {faqs.map((faq, i) => {
          const isOpen = openIndex === i;
          return (
            <div
              key={i}
              className="rounded-2xl border border-gray-100 bg-white overflow-hidden transition-shadow hover:shadow-sm"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="font-medium text-[#1E396A]">{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-[#455D8A] flex-shrink-0 transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`grid transition-all duration-300 ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-5 text-[#455D8A] leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
