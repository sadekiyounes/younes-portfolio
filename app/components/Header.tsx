"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;

const whatsappUrl =
  "https://wa.me/213699060399?text=Hello%20Younes,%20I%20found%20your%20portfolio%20and%20I'm%20interested%20in%20your%20services.%20I%20would%20like%20to%20discuss%20a%20project%20with%20you.";

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function Header(): React.JSX.Element {
  const [active, setActive] = useState("#home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const leftItems = useMemo(() => navItems.slice(0, 3), []);
  const rightItems = useMemo(() => navItems.slice(3), []);

  // هنا تم حل مشكلة الثقل في التمرير
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      {
        rootMargin: "-40% 0px -60% 0px",
      }
    );

    navItems.forEach((item) => {
      const section = document.querySelector(item.href);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleSmoothScroll = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith("#")) return;

    event.preventDefault();
    setMobileOpen(false);

    const target = document.querySelector(href) as HTMLElement | null;
    if (!target) return;

    const headerOffset = 104;
    const startY = window.scrollY;
    const targetY =
      target.getBoundingClientRect().top + window.scrollY - headerOffset;

    const distance = targetY - startY;
    const duration = 900;
    let startTime: number | null = null;

    const step = (currentTime: number) => {
      if (startTime === null) startTime = currentTime;

      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeInOutCubic(progress);

      window.scrollTo(0, startY + distance * eased);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        window.history.replaceState(null, "", href);
      }
    };

    window.requestAnimationFrame(step);
  };

  const NavLink = ({
    item,
    mobile = false,
  }: {
    item: (typeof navItems)[number];
    mobile?: boolean;
  }) => {
    const isActive = active === item.href;

    return (
      <Link
        href={item.href}
        onClick={(event) => handleSmoothScroll(event, item.href)}
        className={[
          "group relative inline-flex items-center justify-center transition-all duration-300",
          mobile
            ? "w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4 text-base"
            : "px-3 py-2 text-[13px]",
        ].join(" ")}
      >
        <span
          className={[
            "relative font-medium tracking-[0.01em] transition-colors duration-300",
            isActive ? "text-white" : "text-white/72 group-hover:text-white",
          ].join(" ")}
        >
          {item.label}
        </span>

        {isActive && (
          <>
            {mobile ? (
              <span className="absolute inset-y-0 left-0 w-[3px] rounded-full bg-yellow-300/85" />
            ) : (
              <span className="absolute bottom-0 left-1/2 h-[2px] w-8 -translate-x-1/2 rounded-full bg-yellow-300/85 shadow-[0_0_18px_rgba(255,210,20,0.16)]" />
            )}
          </>
        )}
      </Link>
    );
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-[9999]"
      >
        <div className="mx-auto max-w-[1320px] px-4 pt-4 md:px-6">
          <div className="relative mx-auto h-[76px] rounded-full border border-white/10 bg-black/55 shadow-[0_18px_60px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
            <div className="absolute inset-0 rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.025))]" />
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_0%,rgba(255,210,20,0.06),transparent_38%)]" />

            <div className="relative flex h-full items-center px-4 md:px-6">
              <div className="hidden flex-1 items-center justify-start gap-5 lg:flex">
                {leftItems.map((item) => (
                  <NavLink key={item.href} item={item} />
                ))}
              </div>

              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <Link
                  href="#home"
                  onClick={(event) => handleSmoothScroll(event, "#home")}
                  className="group relative block"
                  aria-label="Go to home"
                >
                  <span className="select-none text-[1.85rem] font-normal italic leading-none tracking-[0.02em] text-white/96 [font-family:cursive] transition-all duration-300 group-hover:text-white">
                    younès
                  </span>
                  <span className="absolute -bottom-1 left-1/2 h-[1.5px] w-10 -translate-x-1/2 rounded-full bg-[linear-gradient(90deg,transparent,rgba(255,210,20,0.72),transparent)] opacity-80" />
                </Link>
              </div>

              <div className="hidden flex-1 items-center justify-end gap-5 lg:flex">
                {rightItems.map((item) => (
                  <NavLink key={item.href} item={item} />
                ))}

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="ml-2 inline-flex h-[42px] items-center justify-center rounded-full border border-white/12 bg-white/[0.05] px-5 text-[13px] font-medium text-white/90 transition-all duration-300 hover:border-yellow-300/20 hover:bg-white/[0.08] hover:text-white"
                >
                  Let&apos;s Talk
                </a>
              </div>

              <div className="flex w-full items-center justify-between lg:hidden">
                <button
                  type="button"
                  onClick={() => setMobileOpen(true)}
                  aria-label="Open menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-white/90"
                >
                  <span className="flex flex-col gap-[4px]">
                    <span className="h-[2px] w-5 rounded-full bg-current" />
                    <span className="h-[2px] w-5 rounded-full bg-current" />
                    <span className="h-[2px] w-5 rounded-full bg-current" />
                  </span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-[42px] items-center justify-center rounded-full border border-white/10 bg-white/[0.05] px-5 text-[13px] font-medium text-white/90"
                >
                  Let&apos;s Talk
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close menu overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed fixed inset-0 z-[9998] bg-black/60 backdrop-blur-sm lg:hidden"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed right-0 top-0 z-[9999] flex h-screen w-[86%] max-w-[360px] flex-col border-l border-white/10 bg-[linear-gradient(180deg,rgba(8,8,8,0.94),rgba(5,5,5,0.9))] px-5 pb-6 pt-6 backdrop-blur-2xl lg:hidden"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="text-[1.55rem] italic text-white [font-family:cursive]">
                  younès
                </span>

                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/85"
                >
                  ✕
                </button>
              </div>

              <div className="flex flex-col gap-3">
                {navItems.map((item) => (
                  <NavLink key={`mobile-${item.href}`} item={item} mobile />
                ))}
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-auto inline-flex h-12 items-center justify-center rounded-2xl border border-yellow-300/14 bg-[linear-gradient(180deg,rgba(255,210,20,0.08),rgba(255,210,20,0.03))] px-5 text-sm font-medium text-white"
              >
                Let&apos;s Talk
              </a>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}