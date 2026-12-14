"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Logo from "@/components/Logo";

const LINKS = [
  { href: "/#how", label: "How it works" },
  { href: "/#what", label: "What we do" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const wide = window.matchMedia("(min-width: 1024px)");
    const close = () => setOpen(false);
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    wide.addEventListener("change", close);
    window.addEventListener("keydown", escape);
    window.addEventListener("hashchange", close);
    return () => {
      wide.removeEventListener("change", close);
      window.removeEventListener("keydown", escape);
      window.removeEventListener("hashchange", close);
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="wrap flex h-[72px] items-center justify-between gap-6">
          <Link href="/#top" onClick={() => setOpen(false)} aria-label="RepFlow home" className="shrink-0">
            <Logo className="h-8 w-auto" />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center p-1 lg:flex"
          >
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-full px-3.5 py-1.5 text-[15px] font-medium text-white/70 transition-colors duration-150 hover:bg-white/[0.06] hover:text-white"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/#assessment"
              onClick={() => setOpen(false)}
              className="cta hidden px-5 py-2.5 text-[15px] sm:inline-flex"
            >
              Start a build
              <ArrowRight aria-hidden className="h-4 w-4" strokeWidth={2.5} />
            </Link>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
              className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-midnight/70 text-white transition-transform duration-150 active:scale-95 lg:hidden"
            >
              <span
                className={`absolute h-[1.5px] w-[18px] bg-current transition-transform duration-300 ${
                  open ? "rotate-45" : "-translate-y-[4px]"
                }`}
              />
              <span
                className={`absolute h-[1.5px] w-[18px] bg-current transition-transform duration-300 ${
                  open ? "-rotate-45" : "translate-y-[4px]"
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="rf-menu fixed inset-0 z-40 flex flex-col overflow-y-auto overscroll-contain px-6 pb-10 pt-[84px] lg:hidden">
          <nav aria-label="Mobile" className="relative flex flex-col">
            {LINKS.map((l, i) => (
              <div key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-white/10 py-5 font-display text-[32px] font-bold tracking-[-0.03em] text-safety"
                >
                  {l.label}
                  <span aria-hidden className="label text-steel tabular">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </Link>
              </div>
            ))}
          </nav>
          <Link
            href="/#assessment"
            onClick={() => setOpen(false)}
            className="cta relative mt-8 shrink-0 justify-center px-6 py-4 text-lg"
          >
            Tell us your first “I wish”
            <ArrowRight aria-hidden className="h-5 w-5" strokeWidth={2.5} />
          </Link>
        </div>
      )}
    </>
  );
}
