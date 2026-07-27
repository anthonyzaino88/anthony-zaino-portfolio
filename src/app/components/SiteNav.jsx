"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const LINKS = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "capabilities", label: "Capabilities" },
  { id: "log", label: "Log" },
  { id: "contact", label: "Contact" },
];

export default function SiteNav() {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? (doc.scrollTop / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="border-b border-line bg-paper/85 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
          <Link
            href="/#top"
            className="group flex items-baseline gap-2"
            aria-label="Anthony Zaino — home"
          >
            <span className="display text-lg leading-none text-ink">
              Anthony Zaino
            </span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 translate-y-[-1px] rounded-full bg-accent transition-transform duration-300 group-hover:scale-150"
            />
          </Link>

          <ul className="hidden items-center gap-7 md:flex">
            {LINKS.map((link) => (
              <li key={link.id}>
                <Link
                  href={`/#${link.id}`}
                  aria-current={active === link.id ? "true" : undefined}
                  className={`mono text-[0.78rem] tracking-wide transition-colors ${
                    active === link.id
                      ? "text-accent"
                      : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href="/Anthony_Zaino_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="mono rounded-[3px] border border-ink px-3.5 py-1.5 text-[0.78rem] text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                Résumé
              </a>
            </li>
          </ul>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 items-center justify-center md:hidden"
          >
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 block h-[1.5px] w-5 bg-ink transition-[top,transform] duration-300 ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 block h-[1.5px] w-5 bg-ink transition-opacity duration-300 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 block h-[1.5px] w-5 bg-ink transition-[top,transform] duration-300 ${
                  open ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </nav>

        <div
          className="h-px origin-left bg-accent transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${progress / 100})` }}
          aria-hidden="true"
        />
      </div>

      {open && (
        <div className="border-b border-line bg-paper md:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-5 py-2 sm:px-8">
            {LINKS.map((link) => (
              <li key={link.id} className="border-b border-line last:border-0">
                <Link
                  href={`/#${link.id}`}
                  onClick={() => setOpen(false)}
                  className="mono flex items-center justify-between py-3.5 text-sm text-ink"
                >
                  {link.label}
                  <span aria-hidden="true" className="text-ink-faint">↗</span>
                </Link>
              </li>
            ))}
            <li className="pt-3 pb-2">
              <a
                href="/Anthony_Zaino_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="mono inline-flex rounded-[3px] border border-ink px-3.5 py-2 text-sm text-ink"
              >
                Download résumé
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
