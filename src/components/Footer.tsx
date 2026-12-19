import Link from "next/link";
import Logo, { LogoMark } from "./Logo";
import { navLinks, site } from "@/lib/site";
import { bookingLabel } from "@/lib/services";

const columns = [
  { title: "Explore", links: [...navLinks] },
  {
    title: "Get started",
    links: [
      { href: site.bookingPath, label: bookingLabel },
      { href: "/worship-leading", label: "Guest worship leading" },
      { href: "/services", label: "What we work on" },
    ],
  },
  {
    title: "Contact",
    links: [
      { href: `mailto:${site.email}`, label: site.email },
      { href: "/contact", label: site.founder.location },
      { href: "/privacy", label: "Privacy policy" },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Logo variant="light" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/70">
            Ministry and leadership consulting for worship leaders, pastors, ministry directors, and church
            teams. {site.tagline}
          </p>
          <Link
            href={site.bookingPath}
            className="mt-6 inline-flex items-center bg-bronze px-5 py-3 text-sm font-medium text-white hover:bg-bronze-deep"
          >
            {bookingLabel}
          </Link>
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white">{col.title}</p>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((link) => (
                <li key={`${col.title}-${link.href}-${link.label}`}>
                  {link.href.startsWith("mailto:") ? (
                    <a href={link.href} className="text-sm text-white/70 transition-colors hover:text-white">
                      {link.label}
                    </a>
                  ) : (
                    <Link href={link.href} className="text-sm text-white/70 transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-5 py-5 text-xs uppercase tracking-[0.14em] text-white/60 sm:flex-row sm:items-center sm:justify-end sm:px-8">
          <ul className="flex flex-wrap gap-5">
            <li>
              <Link href="/worship-leading" className="hover:text-white">
                Guest worship leading
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-white">
                Services
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-10 text-center">
        <div className="flex flex-col items-center gap-3">
          <LogoMark size={42} variant="light" />
          <p className="font-heading text-sm font-semibold tracking-[0.2em]">
            SIX<span className="text-bronze">33</span>
          </p>
          <p className="text-xs text-white/55">
            &copy; {year} {site.legalName}
          </p>
        </div>
      </div>
    </footer>
  );
}
