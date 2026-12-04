"use client";

import { ScrollReveal } from "@/src/components/ui/ScrollReveal";

const reasons = [
  {
    title: "Top North American suppliers",
    description:
      "We work with the top used clothing suppliers in Canada and the USA, so the product you order is the product that loads.",
  },
  {
    title: "Quality transparency",
    description:
      "Clear grading standards with detailed specifications for every shipment. Know exactly what you're receiving before it ships.",
  },
  {
    title: "Export-ready logistics",
    description:
      "Streamlined shipping to ports worldwide. Proper documentation, container loading, and customs compliance handled professionally.",
  },
  {
    title: "Scalable volume",
    description:
      "From single containers to ongoing contracts. Flexible capacity to meet your business needs as they grow.",
  },
  {
    title: "Direct communication",
    description:
      "Work directly with our team. No middlemen, no confusion. Clear communication from inquiry to delivery.",
  },
  {
    title: "Responsible reuse",
    description:
      "Every bale we ship keeps clothing in use. Supporting the circular economy through responsible textile reuse.",
  },
];

export default function Why() {
  return (
    <section id="why" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-4xl font-extrabold leading-[1.05] text-harbour sm:text-5xl lg:text-6xl">
              Why Magnum Global
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink">
              A trusted partner for international buyers seeking consistency,
              quality, and reliability.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <ScrollReveal key={reason.title} delay={(index % 3) + 1}>
              <div className="group h-full border-t-2 border-harbour/15 pt-6 transition-colors duration-300 hover:border-signal">
                <h3 className="font-display text-xl font-extrabold text-harbour">
                  {reason.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-ink">
                  {reason.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
