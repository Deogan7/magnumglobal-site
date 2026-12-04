import Link from "next/link";
import { LogoLockup } from "@/src/components/ui/Logo";

const links = [
  { href: "#supply", label: "What we supply" },
  { href: "#why", label: "Why Magnum" },
  { href: "#process", label: "How it works" },
  { href: "#about", label: "About us" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-harbour text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 border-b border-white/10 py-16 lg:flex-row lg:items-center lg:justify-between lg:py-20">
          <h2 className="max-w-3xl font-display text-4xl font-extrabold leading-[1.05] sm:text-5xl">
            Ready to load your next <span className="text-signal">container?</span>
          </h2>
          <Link
            href="#contact"
            className="inline-flex shrink-0 items-center justify-center self-start rounded-lg bg-signal px-8 py-4 text-base font-semibold text-harbour transition-colors hover:bg-white lg:self-auto"
          >
            Request a quote
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-10 py-14 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="#top" aria-label="Magnum Global Trading, back to top">
              <LogoLockup tone="dark" size="lg" />
            </Link>
            <p className="mt-7 font-display text-xl font-extrabold text-white">
              Moving the World&rsquo;s Wardrobe.
            </p>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/75">
              Used clothing, shoes, linens and household goods from the top
              suppliers in Canada and the USA, supplied to wholesale buyers
              worldwide.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Explore</h3>
            <ul className="mt-5 space-y-3">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[15px] text-white/85 transition-colors hover:text-signal">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Contact</h3>
            <ul className="mt-5 space-y-3 text-[15px] text-white/85">
              <li>
                <a href="mailto:sales@magnumglobal.ca" className="transition-colors hover:text-signal">
                  sales@magnumglobal.ca
                </a>
              </li>
              <li>
                <address className="not-italic leading-relaxed">
                  15355 24 Avenue
                  <br />
                  Surrey, BC, Canada
                </address>
              </li>
              <li>Shipping worldwide</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 py-7 text-sm text-mist">
          &copy; {new Date().getFullYear()} Magnum Global Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
