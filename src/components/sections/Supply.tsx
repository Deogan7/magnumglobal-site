"use client";

import { useState } from "react";
import Image from "next/image";
import { ScrollReveal } from "@/src/components/ui/ScrollReveal";
import { addToQuote, categories } from "@/src/data/categories";

function QuoteButton({ title, className = "" }: { title: string; className?: string }) {
  return (
    <button
      type="button"
      onClick={() => addToQuote(title)}
      className={`inline-flex items-center gap-2 rounded-lg bg-signal px-5 py-3 text-sm font-semibold text-harbour transition-colors hover:bg-harbour hover:text-white ${className}`}
    >
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" d="M12 5v14M5 12h14" />
      </svg>
      Add to quote
    </button>
  );
}

export default function Supply() {
  const [active, setActive] = useState(0);

  return (
    <section id="supply" className="bg-dock py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-4xl font-extrabold leading-[1.05] text-harbour sm:text-5xl lg:text-6xl">
              What We Supply
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink">
              Used clothing, shoes, linens and household goods, graded, packed and shipped to wholesale buyers worldwide.
            </p>
          </div>
        </ScrollReveal>

        {/* Desktop: interactive catalogue */}
        <ScrollReveal className="mt-14 hidden lg:block">
          <div className="grid grid-cols-[1fr_1.05fr] gap-14">
            <ul className="border-t border-harbour/15">
              {categories.map((c, i) => {
                const on = i === active;
                return (
                  <li key={c.title} className="border-b border-harbour/15">
                    <button
                      type="button"
                      aria-expanded={on}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onClick={() => setActive(i)}
                      className="group flex w-full items-baseline gap-6 py-5 text-left"
                    >
                      <span
                        className={`flex-1 font-display text-[1.7rem] font-extrabold leading-tight transition-all duration-300 ${
                          on ? "translate-x-2 text-harbour" : "text-harbour/45 group-hover:text-harbour"
                        }`}
                      >
                        {c.title}
                      </span>
                      <svg
                        className={`h-5 w-5 self-center text-signal-ink transition-all duration-300 ${
                          on ? "opacity-100" : "-translate-x-3 opacity-0"
                        }`}
                        fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </button>
                    <div
                      inert={!on}
                      className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                        on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="flex items-end justify-between gap-6 pb-6">
                          <p className="max-w-sm text-[15px] leading-relaxed text-ink">
                            {c.description}
                          </p>
                          <QuoteButton title={c.title} className="shrink-0" />
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="sticky top-24 h-[min(42rem,calc(100vh-8rem))] self-start overflow-hidden rounded-xl bg-harbour">
              {categories.map((c, i) => (
                <Image
                  key={c.title}
                  src={c.image}
                  alt={i === active ? c.title : ""}
                  fill
                  sizes="(min-width: 1280px) 620px, 50vw"
                  priority={i === 0}
                  className={`object-cover transition-all duration-700 ease-out ${
                    i === active ? "scale-100 opacity-100" : "scale-105 opacity-0"
                  }`}
                />
              ))}
              <p className="absolute bottom-5 left-5 rounded-md bg-harbour px-4 py-2.5 text-sm font-semibold text-white">
                {categories[active].title}
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Mobile / tablet: swipeable cards */}
      <div className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:px-6 lg:hidden">
        {categories.map((c) => (
          <article
            key={c.title}
            className="flex w-[82%] max-w-sm shrink-0 snap-center flex-col overflow-hidden rounded-xl bg-white"
          >
            <div className="relative aspect-[4/3]">
              <Image src={c.image} alt={c.title} fill sizes="(min-width: 640px) 384px, 82vw" className="object-cover" />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-display text-xl font-extrabold text-harbour">{c.title}</h3>
              <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink">{c.description}</p>
              <QuoteButton title={c.title} className="mt-5 self-start" />
            </div>
          </article>
        ))}
      </div>
      <p className="mt-4 px-4 text-center text-sm text-ink sm:px-6 lg:hidden">Swipe to see all nine</p>
    </section>
  );
}
