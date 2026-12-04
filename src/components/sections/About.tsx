"use client";

import Image from "next/image";
import { ScrollReveal } from "@/src/components/ui/ScrollReveal";

const facts = [
  { value: "Surrey, BC", label: "Headquarters" },
  { value: "Canada + USA", label: "Supplier network" },
  { value: "Worldwide", label: "Delivery" },
];

export default function About() {
  return (
    <section id="about" className="bg-dock py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <ScrollReveal animation="fade-left">
            <h2 className="font-display text-4xl font-extrabold leading-[1.05] text-harbour sm:text-5xl">
              About Magnum Global Trading
            </h2>
            <div className="mt-7 space-y-4 text-lg leading-relaxed text-ink">
              <p>
                Magnum Global is a Canadian used clothing company. We work with
                the top suppliers in Canada and the USA and supply graded
                clothing, shoes, linens and household goods to wholesale buyers
                worldwide.
              </p>
              <p>
                Our operations are built on transparency, consistency, and
                regulatory compliance. International buyers need a partner who
                delivers on specification, holds quality standards, and handles
                export logistics professionally.
              </p>
              <p>
                With over 25 years of experience in the industry, we have built
                strong relationships with suppliers, sorting facilities, and
                logistics providers, which means competitive pricing and
                flexible volumes for every market we serve. Asia is one of our
                largest markets: we ship to South Asia, Malaysia, Vietnam and
                Thailand from both North America and Europe.
              </p>
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-harbour/15 pt-8">
              {facts.map((f) => (
                <div key={f.label}>
                  <dd className="font-display text-base font-extrabold text-harbour sm:text-lg">
                    {f.value}
                  </dd>
                  <dt className="mt-1 text-sm text-ink">{f.label}</dt>
                </div>
              ))}
            </dl>
          </ScrollReveal>

          <ScrollReveal animation="fade-right" delay={2}>
            <div className="relative pb-16 pr-8 sm:pr-16">
              <div className="group relative aspect-[4/3] overflow-hidden rounded-xl">
                <Image
                  src="/images/about.png"
                  alt="Baled clothing on pallets in the Magnum Global warehouse"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(min-width: 1024px) 560px, 100vw"
                />
              </div>
              <div className="group absolute bottom-0 right-0 aspect-square w-[46%] overflow-hidden rounded-xl border-8 border-dock">
                <Image
                  src="/images/hero/warehouse-ready.jpg"
                  alt="Wrapped bales staged for loading"
                  fill
                  className="origin-top-left scale-[1.35] object-cover object-left-top transition-transform duration-700 group-hover:scale-[1.42]"
                  sizes="(min-width: 1024px) 360px, 62vw"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
