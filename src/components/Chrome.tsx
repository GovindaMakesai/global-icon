"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { company, navLinks, PLAY_STORE_URL } from "@/lib/site";

function linkFor(id: string, onHome: boolean) {
  return onHome ? `#${id}` : `/#${id}`;
}

export function ScrollProgress() {
  useEffect(() => {
    const bar = document.getElementById("scroll-progress");
    if (!bar) return;
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const progress = height > 0 ? window.scrollY / height : 0;
      bar.style.transform = `scaleX(${progress})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      id="scroll-progress"
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-0.5 origin-left bg-gradient-to-r from-[#7eb6ff] via-[#c4b5fd] to-[#7ee7ff]"
      style={{ transform: "scaleX(0)" }}
    />
  );
}

export function Navbar() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 16;
      setScrolled((current) => (current === next ? current : next));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!onHome) return;
    const nodes = navLinks
      .map((item) => document.getElementById(item.hrefId))
      .filter((node): node is HTMLElement => Boolean(node));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0.1, 0.3, 0.6] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [onHome]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = !onHome || scrolled || open;

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid
          ? "border-b border-white/10 bg-[#05070e]/82 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="shell flex h-20 items-center justify-between gap-4">
        <a href={linkFor("top", onHome)} className="group flex min-w-0 items-center gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full border border-white/20 bg-black transition duration-300 group-hover:border-[#7ee7ff]/70 group-hover:shadow-[0_0_28px_rgba(126,231,255,0.35)]">
            <Image src="/brand/logo-mark.png" alt="" width={44} height={44} className="h-11 w-11 object-cover" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold tracking-tight">
              {company.legalName.replace(" Private Limited", "")}
            </span>
            <span className="block truncate text-[10px] tracking-[0.22em] text-white/60 uppercase">
              {company.brand}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-5 xl:flex" aria-label="Primary">
          {navLinks.map((item) => (
            <a
              key={item.hrefId}
              href={linkFor(item.hrefId, onHome)}
              aria-current={active === item.hrefId ? "true" : undefined}
              className={`text-[0.82rem] transition ${
                active === item.hrefId ? "text-white" : "text-white/68 hover:text-white"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-10 items-center gap-1.5 rounded-full bg-white px-4 text-sm font-semibold text-[#101624] transition hover:bg-[#e7f6ff] sm:inline-flex"
          >
            Get AP Live
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </header>

      {open ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="fixed inset-0 top-20 z-[60] overflow-y-auto bg-[#05070e] px-6 py-8 xl:hidden"
        >
          <ul className="space-y-2">
            {navLinks.map((item) => (
              <li key={item.hrefId}>
                <a
                  href={linkFor(item.hrefId, onHome)}
                  onClick={() => setOpen(false)}
                  className="block border-b border-white/10 py-4 text-3xl font-medium tracking-[-0.04em]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-white px-5 font-semibold text-[#101624]"
          >
            Get AP Live
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </nav>
      ) : null}
    </>
  );
}

export function Loader() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem("gi-intro");
    if (reduce || seen) {
      node.hidden = true;
      return;
    }
    const timer = window.setTimeout(() => {
      sessionStorage.setItem("gi-intro", "1");
      node.hidden = true;
    }, 1500);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      ref={ref}
      className="fixed inset-0 z-[80] grid place-items-center bg-[#05070e]"
      role="status"
      aria-live="polite"
    >
      <div className="w-56 text-center">
        <Image
          src="/brand/logo-mark.png"
          alt="Global Icon"
          width={80}
          height={80}
          priority
          className="mx-auto mb-5 h-20 w-20 rounded-2xl object-cover shadow-[0_0_36px_rgba(126,231,255,0.18)]"
        />
        <p className="text-xs tracking-[0.32em] text-azure uppercase">Global Icon</p>
        <p className="mt-3 text-lg font-medium">Muqaddas Technology</p>
        <div className="mt-6 h-px overflow-hidden bg-white/10">
          <div className="loader-line h-px bg-gradient-to-r from-[#9ec5ff] to-[#7ee7ff]" />
        </div>
        <p className="sr-only">Loading the Global Icon website</p>
      </div>
    </div>
  );
}
