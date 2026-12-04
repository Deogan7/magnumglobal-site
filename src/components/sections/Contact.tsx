"use client";

import { useEffect, useState } from "react";
import { categories, INTEREST_EVENT } from "@/src/data/categories";

const volumes = ["1 container", "2-5 containers", "6+ containers", "Recurring supply"];

const field =
  "mt-2 block w-full rounded-md border border-harbour/20 bg-white px-4 py-3 text-harbour placeholder-ink/60 transition-colors focus:border-harbour focus:outline-none focus:ring-2 focus:ring-signal";
const label = "block text-sm font-semibold text-harbour";

export default function Contact() {
  const [interests, setInterests] = useState<string[]>([]);
  const [volume, setVolume] = useState("");

  // "Add to quote" buttons in the catalogue drop their category in here
  useEffect(() => {
    const onInterest = (e: Event) => {
      const title = (e as CustomEvent<string>).detail;
      setInterests((cur) => (cur.includes(title) ? cur : [...cur, title]));
    };
    window.addEventListener(INTEREST_EVENT, onInterest);
    return () => window.removeEventListener(INTEREST_EVENT, onInterest);
  }, []);

  const toggle = (title: string) =>
    setInterests((cur) =>
      cur.includes(title) ? cur.filter((t) => t !== title) : [...cur, title]
    );

  return (
    <section id="contact" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <h2 className="font-display text-4xl font-extrabold leading-[1.05] text-harbour sm:text-5xl">
              Get in Touch
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink">
              Tell us what you need and where it&rsquo;s going. Our team will
              respond within 24-48 business hours.
            </p>

            <dl className="mt-10 divide-y divide-harbour/15 border-y border-harbour/15">
              <div className="flex items-baseline justify-between gap-6 py-5">
                <dt className="text-sm text-ink">Email</dt>
                <dd>
                  <a
                    href="mailto:sales@magnumglobal.ca"
                    className="font-display text-lg font-extrabold text-harbour underline decoration-signal decoration-2 underline-offset-4 hover:text-signal-ink"
                  >
                    sales@magnumglobal.ca
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 py-5">
                <dt className="text-sm text-ink">Address</dt>
                <dd className="text-right">
                  <address className="font-display text-lg font-extrabold not-italic leading-snug text-harbour">
                    15355 24 Avenue
                    <br />
                    Surrey, BC, Canada
                  </address>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 py-5">
                <dt className="text-sm text-ink">Shipping</dt>
                <dd className="font-display text-lg font-extrabold text-harbour">Worldwide</dd>
              </div>
            </dl>

            <div className="mt-10 rounded-xl bg-dock p-7">
              <h3 className="font-semibold text-harbour">Helpful to include</h3>
              <ul className="mt-4 space-y-3 text-[15px] text-ink">
                {[
                  "Product types and grades of interest",
                  "Estimated volume requirements",
                  "Destination port or country",
                  "Frequency of orders (one-time or recurring)",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 shrink-0 bg-signal" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <form
            action="https://formspree.io/f/mdaagwze"
            method="POST"
            className="rounded-xl bg-dock p-6 sm:p-10"
          >
            <input type="hidden" name="productInterest" value={interests.join(", ")} />
            <input type="hidden" name="volume" value={volume} />

            <fieldset>
              <legend className={label}>
                What are you looking for?
                <span className="ml-2 font-normal text-ink">Pick any that apply</span>
              </legend>
              <div className="mt-4 flex flex-wrap gap-2">
                {categories.map((c) => {
                  const on = interests.includes(c.title);
                  return (
                    <button
                      key={c.title}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(c.title)}
                      className={`inline-flex items-center gap-2 rounded-md border px-4 py-2.5 text-sm font-medium transition-colors ${
                        on
                          ? "border-harbour bg-harbour text-white"
                          : "border-harbour/25 bg-white text-harbour hover:border-harbour"
                      }`}
                    >
                      <svg
                        className={`h-3.5 w-3.5 transition-transform ${on ? "text-signal" : "rotate-45 text-ink"}`}
                        fill="none" viewBox="0 0 24 24" strokeWidth="3" stroke="currentColor" aria-hidden="true"
                      >
                        {on ? (
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        ) : (
                          <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
                        )}
                      </svg>
                      {c.title}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="mt-9">
              <legend className={label}>How much?</legend>
              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {volumes.map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={volume === v}
                    onClick={() => setVolume(volume === v ? "" : v)}
                    className={`rounded-md border px-3 py-3.5 text-sm font-medium transition-colors ${
                      volume === v
                        ? "border-harbour bg-harbour text-white"
                        : "border-harbour/25 bg-white text-harbour hover:border-harbour"
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </fieldset>

            <p className={`${label} mt-9`}>Where should we send the quote?</p>
            <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={label}>Full name *</label>
                <input type="text" id="name" name="name" required autoComplete="name" className={field} />
              </div>
              <div>
                <label htmlFor="company" className={label}>Company name *</label>
                <input type="text" id="company" name="company" required autoComplete="organization" className={field} />
              </div>
              <div>
                <label htmlFor="email" className={label}>Email address *</label>
                <input type="email" id="email" name="email" required autoComplete="email" className={field} />
              </div>
              <div>
                <label htmlFor="country" className={label}>Destination country *</label>
                <input type="text" id="country" name="country" required autoComplete="country-name" className={field} />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="message" className={label}>Message *</label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                placeholder="Grades, sorting preferences, destination port, timing…"
                className={field}
              />
            </div>

            <button
              type="submit"
              className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-signal px-7 py-4 text-base font-semibold text-harbour transition-colors hover:bg-harbour hover:text-white"
            >
              Send inquiry
              {interests.length > 0 && (
                <span className="rounded-full bg-harbour px-2.5 py-0.5 text-xs font-bold text-white transition-colors group-hover:bg-signal group-hover:text-harbour">
                  {interests.length} {interests.length === 1 ? "product" : "products"}
                </span>
              )}
              <svg className="h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
