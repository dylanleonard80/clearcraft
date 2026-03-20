"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How does the consultation work?",
    a: "It\u2019s a free 30-minute call where we learn about your business, walk through your goals, and outline a recommended approach with a clear quote \u2014 no obligations.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept all major credit cards, debit cards, and bank transfers (ACH). Payment is processed securely through Stripe.",
  },
  {
    q: "Do you require a deposit before starting?",
    a: "Yes \u2014 we require a 50% deposit to kick off your project. The remaining 50% is due upon completion, before the final handoff and launch.",
  },
  {
    q: "What happens if the scope changes mid-project?",
    a: "Scope changes happen \u2014 and that\u2019s okay. If the project grows beyond the original agreement, we\u2019ll re-scope the additions, provide an updated quote, and only proceed once you approve.",
  },
  {
    q: "Do you offer payment plans?",
    a: "At this time we don\u2019t offer extended payment plans. All projects follow our standard 50/50 structure \u2014 half upfront, half on completion.",
  },
  {
    q: "Is there a refund policy?",
    a: "We stand behind our work with a 100% satisfaction guarantee. If the final product doesn\u2019t meet the agreed-upon scope and you\u2019re not satisfied, we\u2019ll issue a full refund.",
  },
  {
    q: "Are there any recurring costs after launch?",
    a: "Your website itself has no mandatory recurring fees. We offer optional managed hosting and monthly maintenance plans that cover updates, backups, security patches, and performance monitoring. Domain renewals are handled separately and typically cost $10\u2013$20/year.",
  },
  {
    q: "How long is the quote valid for?",
    a: "All quotes are valid for 30 days from the date they\u2019re issued. After that, we\u2019re happy to re-scope if anything has changed.",
  },
];

export default function PricingFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="anim-blur-in mb-24 md:mb-32">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-display font-semibold tracking-tight mb-4">
          Pricing FAQ
        </h2>
        <p className="text-[#455D8A] text-lg max-w-xl mx-auto">
          Common questions about how we price and deliver projects.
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
