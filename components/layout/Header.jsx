"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import navData from "@/data/nav.json";
import servicesData from "@/data/services.json";
import siteData from "@/data/site.json";
import Button from "@/components/ui/Button";
import { IconMenu, IconClose, IconChevronDown, SERVICE_ICONS } from "@/components/ui/Icons";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(null);
  const pathname = usePathname();

  // Close any open menus on route change. Adjusting state during render
  // (rather than in an effect) avoids an extra render/paint cascade — see
  // https://react.dev/learn/you-might-not-need-an-effect#adjusting-some-state-when-a-prop-changes
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    if (lastPathname !== null) {
      setMobileOpen(false);
      setMegaOpen(false);
    }
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href) => (href === "/" ? pathname === "/" : pathname?.startsWith(href));

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "border-b border-brass/30 bg-midnight/95 backdrop-blur-md"
          : "border-b border-transparent bg-midnight/40 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <Link href="/" className="focus-gold flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-brass/60 font-display text-brass">
            E
          </span>
          <span className="font-display text-xl tracking-wide text-cream">
            Exclus<span className="text-brass">Insider</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-9 lg:flex">
          {navData.primary.map((item) =>
            item.megaMenu ? (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}
              >
                <button
                  type="button"
                  className={`focus-gold flex items-center gap-1.5 text-sm font-semibold tracking-wide uppercase transition-colors ${
                    isActive(item.href) ? "text-brass" : "text-cream/85 hover:text-brass"
                  }`}
                  aria-expanded={megaOpen}
                >
                  {item.label}
                  <IconChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-300 ${megaOpen ? "rotate-180" : ""}`}
                  />
                </button>

                <AnimatePresence>
                  {megaOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute left-1/2 top-full z-50 mt-4 w-[640px] -translate-x-1/2"
                    >
                      <div className="hairline-frame rounded-sm bg-midnight-light/98 p-6 shadow-2xl shadow-black/60">
                        <div className="grid grid-cols-2 gap-1">
                          {servicesData.map((service) => {
                            const Icon = SERVICE_ICONS[service.icon];
                            return (
                              <Link
                                key={service.slug}
                                href={`/services/${service.slug}`}
                                className="focus-gold group flex items-start gap-3 rounded-sm p-3 transition-colors hover:bg-brass/10"
                              >
                                <span className="mt-0.5 text-brass">
                                  <Icon className="h-5 w-5" />
                                </span>
                                <span>
                                  <span className="block text-sm font-semibold text-cream group-hover:text-brass">
                                    {service.title}
                                  </span>
                                  <span className="mt-1 block text-xs leading-relaxed text-cream-dim">
                                    {service.shortDescription}
                                  </span>
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                        <div className="mt-4 border-t border-brass/15 pt-4">
                          <Link
                            href="/services"
                            className="focus-gold text-xs font-semibold uppercase tracking-[0.2em] text-brass hover:text-brass-light"
                          >
                            View Full Services File →
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={`focus-gold text-sm font-semibold tracking-wide uppercase transition-colors ${
                  isActive(item.href) ? "text-brass" : "text-cream/85 hover:text-brass"
                }`}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="hidden lg:block">
          <Button href={navData.cta.href} size="sm">
            {navData.cta.label}
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="focus-gold text-cream lg:hidden"
          aria-label="Open menu"
        >
          <IconMenu className="h-7 w-7" />
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex flex-col bg-midnight lg:hidden"
          >
            <div className="vignette-spotlight" />
            <div className="relative flex items-center justify-between px-6 py-5">
              <span className="font-display text-xl tracking-wide text-cream">
                Exclus<span className="text-brass">Insider</span>
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="focus-gold text-cream"
                aria-label="Close menu"
              >
                <IconClose className="h-7 w-7" />
              </button>
            </div>

            <nav className="relative flex flex-1 flex-col items-start justify-center gap-2 px-8">
              {navData.primary.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * i, duration: 0.4 }}
                >
                  <Link
                    href={item.href}
                    className={`focus-gold font-display text-4xl leading-tight transition-colors ${
                      isActive(item.href) ? "text-brass" : "text-cream hover:text-brass"
                    }`}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="relative flex flex-col gap-4 border-t border-brass/15 px-8 py-8">
              <Button href={navData.cta.href} className="w-full justify-center">
                {navData.cta.label}
              </Button>
              <a href={`mailto:${siteData.email}`} className="text-center text-sm text-cream-dim">
                {siteData.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
