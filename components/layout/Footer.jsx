"use client";

import Link from "next/link";
import siteData from "@/data/site.json";
import servicesData from "@/data/services.json";
import {
  IconArrowRight,
  IconInstagram,
  IconLinkedIn,
  IconX,
  IconYoutube,
} from "@/components/ui/Icons";

const quickLinks = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Team", href: "/team" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

const resources = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Request Access", href: "/contact" },
];

const socials = [
  { label: "Instagram", href: siteData.social.instagram, Icon: IconInstagram },
  { label: "LinkedIn", href: siteData.social.linkedin, Icon: IconLinkedIn },
  { label: "X", href: siteData.social.x, Icon: IconX },
  { label: "YouTube", href: siteData.social.youtube, Icon: IconYoutube },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-brass/15 bg-[linear-gradient(180deg,#12060a_0%,#0b0e1a_60%)] text-cream">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-brass/60 font-display text-brass">
                E
              </span>
              <span className="font-display text-xl tracking-wide">
                Exclus<span className="text-brass">Insider</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream-dim">
              {siteData.description}
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  className="focus-gold flex h-9 w-9 items-center justify-center rounded-full border border-brass/25 text-cream-dim transition-colors hover:border-brass hover:text-brass"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="eyebrow mb-5">Quick Links</h3>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="focus-gold text-sm text-cream-dim transition-colors hover:text-brass">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="eyebrow mb-5">Services</h3>
            <ul className="flex flex-col gap-3">
              {servicesData.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="focus-gold text-sm text-cream-dim transition-colors hover:text-brass"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="eyebrow mb-5">Resources</h3>
            <ul className="flex flex-col gap-3">
              {resources.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="focus-gold text-sm text-cream-dim transition-colors hover:text-brass">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="eyebrow mb-4 mt-8">Off The Record</h3>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col gap-2.5"
            >
              <label htmlFor="footer-newsletter" className="sr-only">
                Email address
              </label>
              <div className="flex items-center border-b border-brass/30 focus-within:border-brass">
                <input
                  id="footer-newsletter"
                  type="email"
                  required
                  placeholder="Your email"
                  className="focus-gold w-full bg-transparent py-2 text-sm text-cream placeholder:text-cream-dim/60 outline-none"
                />
                <button type="submit" aria-label="Subscribe" className="focus-gold p-2 text-brass">
                  <IconArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-brass/15 pt-8 text-xs text-cream-dim sm:flex-row">
          <p>
            © {year} {siteData.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="focus-gold hover:text-brass">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="focus-gold hover:text-brass">
              Terms & Conditions
            </Link>
            <button type="button" onClick={scrollToTop} className="focus-gold hover:text-brass">
              Back To Top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
