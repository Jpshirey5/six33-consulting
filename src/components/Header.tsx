"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import Logo, { LogoMark } from "./Logo";
import { navLinks, site } from "@/lib/site";
import { bookingLabel } from "@/lib/services";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <header className="relative z-40">
      <div className="relative border-b border-line bg-white">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-5 py-4 sm:px-8 lg:min-h-[88px] lg:pl-[168px]">
          <div className="lg:hidden">
            <Logo />
          </div>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={`text-[15px] font-medium transition-colors hover:text-bronze-deep ${
                      isActive(link.href) ? "text-bronze-deep" : "text-ink"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href={site.bookingPath}
              className="group inline-flex items-center rounded-full bg-bronze px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-ink hover:text-bronze focus-visible:bg-ink focus-visible:text-bronze"
            >
              {bookingLabel}
              <span
                aria-hidden="true"
                className="ml-0 inline-flex w-0 translate-x-1 overflow-hidden opacity-0 transition-all duration-300 ease-out group-hover:ml-2 group-hover:w-4 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:ml-2 group-focus-visible:w-4 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:transition-none"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 7h10M8 3l4 4-4 4" />
                </svg>
              </span>
            </Link>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center text-ink hover:bg-sand lg:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
              {open ? (
                <>
                  <path d="M6 6l12 12" />
                  <path d="M18 6L6 18" />
                </>
              ) : (
                <>
                  <path d="M3 8h18" />
                  <path d="M3 16h18" />
                </>
              )}
            </svg>
          </button>
        </div>

        <Link
          href="/"
          aria-label="Six33 Consulting, home"
          className="absolute left-5 top-0 z-50 hidden h-[132px] w-[132px] flex-col items-center justify-center bg-cream shadow-[0_8px_24px_rgba(37,31,25,0.08)] lg:flex"
        >
          <LogoMark size={52} />
          <span className="mt-3 font-heading text-[13px] font-semibold tracking-[0.18em] text-ink">
            SIX<span className="text-bronze">33</span>
          </span>
          <span className="mt-1 text-[9px] font-semibold tracking-[0.28em] text-stone">CONSULTING</span>
        </Link>
      </div>

      <nav id={menuId} aria-label="Main" hidden={!open} className="border-b border-line bg-white lg:hidden">
        <ul className="mx-auto flex max-w-[1200px] flex-col px-5 py-3 sm:px-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`block py-3 text-base font-medium ${isActive(link.href) ? "text-bronze-deep" : "text-ink"}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="pb-3 pt-3">
            <Link
              href={site.bookingPath}
              className="inline-flex w-full items-center justify-center rounded-full bg-ink px-5 py-3 text-sm font-medium text-white"
            >
              {bookingLabel}
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
