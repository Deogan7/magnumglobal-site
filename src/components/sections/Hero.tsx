"use client";

import Link from "next/link";
import Globe from "@/src/components/ui/Globe";
import { useScrollAnimation } from "@/src/hooks/useScrollAnimation";
import { useCountUp } from "@/src/hooks/useCountUp";

function Stat({ end, suffix, label }: { end: number; suffix: string; label: string }) {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>({ threshold: 0.5 });
  const count = useCountUp({ end, duration: 1800, enabled: isVisible });

  return (
    <div ref={ref}>
      <p className="font-display text-3xl font-extrabold text-white sm:text-4xl">
        {count}
        <span className="text-signal">{suffix}</span>
      </p>
      <p className="mt-1.5 text-sm text-mist">{label}</p>
    </div>
  );
}


export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-harbour text-white">
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-32 sm:px-6 lg:px-8 lg:pb-24 lg:pt-44">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-10">
          <div>

            <h1 className="font-display text-[clamp(1.9rem,9.2vw,3.75rem)] font-extrabold leading-[1.02] tracking-[-0.01em] lg:text-[3.1rem] xl:text-[4rem]">
              <span className="rise block" style={{ animationDelay: "0.12s" }}>
                Moving the
              </span>
              <span className="rise block" style={{ animationDelay: "0.22s" }}>
                World&rsquo;s
              </span>
              <span className="rise block text-signal" style={{ animationDelay: "0.32s" }}>
                Wardrobe.
              </span>
            </h1>

            <p
              className="rise mt-7 max-w-xl text-lg leading-relaxed text-white/80"
              style={{ animationDelay: "0.45s" }}
            >
              We work with the top suppliers in Canada and the USA and deliver
              graded clothing, shoes, linens and household goods to wholesale
              buyers around the globe, baled, documented and export-ready.
            </p>

            <div
              className="rise mt-9 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: "0.55s" }}
            >
              <Link
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-signal px-7 py-4 text-base font-semibold text-harbour transition-colors hover:bg-white"
              >
                Request a quote
                <svg className="h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <Link
                href="#supply"
                className="inline-flex items-center justify-center rounded-lg border border-white/30 px-7 py-4 text-base font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-harbour"
              >
                See what we supply
              </Link>
            </div>

            <div
              className="rise mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-white/15 pt-8"
              style={{ animationDelay: "0.65s" }}
            >
              <Stat end={40} suffix="+" label="Countries served" />
              <Stat end={100} suffix="K+" label="Tons annually" />
              <Stat end={25} suffix="+" label="Years of experience" />
            </div>
          </div>

          <div className="rise" style={{ animationDelay: "0.4s" }}>
            <Globe />
          </div>
        </div>
      </div>
    </section>
  );
}
