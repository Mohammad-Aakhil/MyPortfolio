"use client";

import { useEffect, useRef, useState } from "react";
import { nav, profile, resumes } from "@/content/site";
import { Download, Menu } from "./ui/Icons";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDetailsElement>(null);
  const resumeRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close open <details> menus on outside click or Escape.
  useEffect(() => {
    const close = (e: Event) => {
      for (const d of [menuRef.current, resumeRef.current]) {
        if (!d?.open) continue;
        if (e instanceof KeyboardEvent ? e.key === "Escape" : !d.contains(e.target as Node)) d.open = false;
      }
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", close);
    };
  }, []);

  const closeMenu = () => {
    if (menuRef.current) menuRef.current.open = false;
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled ? "border-b border-line bg-ink/80 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <a
        href="#main"
        className="sr-only-focusable absolute top-2 left-2 z-50 rounded-md bg-accent px-3 py-2 font-semibold text-ink"
      >
        Skip to content
      </a>
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="group flex items-center gap-3">
          <span
            aria-hidden
            className="grid h-9 w-9 place-items-center rounded-lg border border-line-strong font-display text-sm font-bold text-accent transition-colors group-hover:border-accent"
          >
            MA
          </span>
          <span className="sr-only sm:not-sr-only sm:font-display sm:text-[0.95rem] sm:font-semibold">{profile.name}</span>
          <span className="sr-only">, back to top</span>
        </a>

        <ul className="hidden items-center gap-7 text-sm text-muted lg:flex">
          {nav.map((n) => (
            <li key={n.href}>
              <a href={n.href} className="link-underline transition-colors hover:text-paper">
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <details ref={resumeRef} className="relative">
            <summary className="btn btn-ghost cursor-pointer list-none py-2 text-sm [&::-webkit-details-marker]:hidden">
              <Download className="h-4 w-4" /> Resume
            </summary>
            <div className="absolute right-0 mt-2 w-56 overflow-hidden rounded-xl border border-line bg-ink-2 p-1.5 shadow-2xl shadow-black/50">
              {resumes.map((r) => (
                <a
                  key={r.href}
                  href={r.href}
                  download
                  className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm hover:bg-surface-2 hover:text-accent"
                >
                  <Download className="h-4 w-4" /> {r.label}
                </a>
              ))}
            </div>
          </details>

          <details ref={menuRef} className="relative lg:hidden">
            <summary
              className="grid h-10 w-10 cursor-pointer list-none place-items-center rounded-lg border border-line-strong [&::-webkit-details-marker]:hidden"
              aria-label="Open section menu"
            >
              <Menu className="h-5 w-5" />
            </summary>
            <ul className="absolute right-0 mt-2 w-52 rounded-xl border border-line bg-ink-2 p-1.5 shadow-2xl shadow-black/50">
              {nav.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    onClick={closeMenu}
                    className="block rounded-lg px-3 py-2.5 text-sm hover:bg-surface-2 hover:text-accent"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </nav>
    </header>
  );
}
