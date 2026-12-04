"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LogoLockup } from "@/src/components/ui/Logo";

const navLinks = [
  { href: "#supply", label: "What we supply" },
  { href: "#why", label: "Why Magnum" },
  { href: "#process", label: "How it works" },
  { href: "#about", label: "About" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState("");

  // Solid bar after the first scroll
  useEffect(() => {
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Highlight the section being read
  useEffect(() => {
    const sections = ["supply", "why", "process", "about", "contact"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setCurrent(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? "bg-harbour/95 backdrop-blur-md border-b border-white/10"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl sm:h-24 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="#top" aria-label="Magnum Global Trading, home" className="shrink-0">
          <LogoLockup tone="dark" size="nav" />
        </Link>

        <div className="hidden md:flex md:items-center md:gap-x-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={current === link.href ? "true" : undefined}
              className={`group relative px-3.5 py-3 text-sm font-medium transition-colors ${
                current === link.href ? "text-white" : "text-white/70 hover:text-white"
              }`}
            >
              {link.label}
              <span
                className={`absolute inset-x-3.5 bottom-1.5 h-0.5 origin-left bg-signal transition-transform duration-300 ${
                  current === link.href ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </Link>
          ))}
          <Link
            href="#contact"
            className="ml-4 rounded-lg bg-signal px-5 py-3 text-sm font-semibold text-harbour transition-colors hover:bg-white"
          >
            Request a quote
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.75" stroke="currentColor" aria-hidden="true">
            {open ? (
              <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 px-4 pb-6 pt-2 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-b border-white/10 py-4 font-display text-xl font-bold text-white"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-5 block rounded-lg bg-signal px-5 py-3.5 text-center text-base font-semibold text-harbour"
          >
            Request a quote
          </Link>
        </div>
      )}
    </header>
  );
}
