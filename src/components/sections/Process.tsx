"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ScrollReveal } from "@/src/components/ui/ScrollReveal";
import { useScrollAnimation } from "@/src/hooks/useScrollAnimation";

const steps = [
  {
    title: "Inquiry",
    description:
      "Submit your requirements through our contact form. Specify product types, grades, quantities, and destination.",
  },
  {
    title: "Quotation",
    description:
      "Receive a detailed quote with pricing, availability, and shipping estimates tailored to your needs.",
  },
  {
    title: "Confirmation",
    description:
      "Review and confirm your order. Payment terms and logistics are finalized at this stage.",
  },
  {
    title: "Processing",
    description:
      "Your order is prepared, quality-checked, and packaged according to specifications.",
  },
  {
    title: "Shipping",
    description:
      "Container loaded and dispatched with full documentation for customs clearance at destination.",
  },
  {
    title: "Delivery",
    description:
      "Track your shipment to arrival. Our team remains available for any post-delivery support.",
  },
];

const STEP_MS = 4200;

export default function Process() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>({
    threshold: 0.35,
    triggerOnce: false,
  });

  // Walk through the steps on its own until the visitor takes over
  useEffect(() => {
    if (!auto || !isVisible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((a) => (a + 1) % steps.length), STEP_MS);
    return () => clearInterval(id);
  }, [auto, isVisible]);

  const choose = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  return (
    <section id="process" className="relative overflow-hidden bg-harbour py-20 text-white lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
              How It Works
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/75">
              A straightforward process from initial inquiry to delivery at your destination.
            </p>
          </div>
        </ScrollReveal>

        <div ref={ref} className="mt-14">
          {/* Step rail */}
          <ol className="grid grid-cols-3 gap-x-3 gap-y-6 lg:grid-cols-6 lg:gap-x-0">
            {steps.map((step, i) => {
              const done = i < active;
              const on = i === active;
              return (
                <li key={step.title} className="relative">
                  {/* connector */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 top-[21px] hidden h-0.5 bg-white/15 ${
                      i < steps.length - 1 ? "lg:block" : ""
                    }`}
                  >
                    <span
                      className={`block h-full origin-left bg-signal transition-transform duration-500 ${
                        done ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </span>
                  <button
                    type="button"
                    aria-current={on ? "step" : undefined}
                    onClick={() => choose(i)}
                    onMouseEnter={() => choose(i)}
                    className="group relative flex w-full flex-col items-start gap-3 text-left"
                  >
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-full border-2 text-sm font-bold tabular-nums transition-colors duration-300 ${
                        on
                          ? "border-signal bg-signal text-harbour"
                          : done
                            ? "border-signal bg-harbour text-signal"
                            : "border-white/25 bg-harbour text-white/70 group-hover:border-white"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`text-sm font-semibold transition-colors lg:text-base ${
                        on ? "text-white" : "text-white/60 group-hover:text-white"
                      }`}
                    >
                      {step.title}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Detail panel */}
          <div className="mt-10 grid overflow-hidden rounded-xl bg-water lg:grid-cols-[1.1fr_1fr]">
            <div className="flex min-h-[19rem] flex-col justify-between p-8 lg:p-12" aria-live="polite">
              <div key={active} className="rise">
                <p className="text-sm font-semibold text-signal">
                  Step {active + 1} of {steps.length}
                </p>
                <h3 className="mt-3 font-display text-4xl font-extrabold lg:text-5xl">{steps[active].title}</h3>
                <p className="mt-3 max-w-md text-lg leading-relaxed text-white/80">
                  {steps[active].description}
                </p>
              </div>
              <div className="mt-8 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => choose((active + steps.length - 1) % steps.length)}
                  aria-label="Previous step"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 transition-colors hover:border-white hover:bg-white hover:text-harbour"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => choose((active + 1) % steps.length)}
                  aria-label="Next step"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 transition-colors hover:border-white hover:bg-white hover:text-harbour"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </button>
                <a
                  href="#contact"
                  className="ml-auto rounded-lg bg-signal px-6 py-3 text-sm font-semibold text-harbour transition-colors hover:bg-white"
                >
                  Start an inquiry
                </a>
              </div>
            </div>
            <div className="relative min-h-[15rem]">
              <Image
                src="/images/hero/global.png"
                alt="Container port at sunrise"
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
