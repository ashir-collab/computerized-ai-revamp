"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { NAV_ITEMS } from "@/lib/constants";
import { scrollToSection } from "@/lib/scroll";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrolled } from "@/hooks/useScrolled";
import { useLoading } from "@/components/providers/LoadingProvider";
import { cn } from "@/lib/utils";

const SECTION_IDS = NAV_ITEMS.map((n) => n.id);

export default function Navbar() {
  const scrolled = useScrolled(40);
  const active = useActiveSection(SECTION_IDS);
  const { loaded } = useLoading();
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  // GSAP slide-down entrance once the loader dismisses
  useEffect(() => {
    if (!loaded || !navRef.current) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      gsap.set(navRef.current, { y: 0, opacity: 1 });
      return;
    }
    gsap.fromTo(
      navRef.current,
      { y: -90, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: 0.15 }
    );
  }, [loaded]);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => window.innerWidth >= 1024 && setMenuOpen(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const handleNav = (id: string) => {
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <header
        ref={navRef}
        style={{ opacity: 0 }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={cn(
            "mx-auto flex max-w-7xl items-center justify-between px-6 transition-all duration-500 lg:px-10",
            scrolled
              ? "my-3 rounded-2xl border border-white/50 bg-white/60 py-3 shadow-glass backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06]"
              : "border border-transparent py-5"
          )}
        >
          <button
            onClick={() => handleNav("home")}
            aria-label="Go to top"
            className="transition-transform hover:scale-[1.03]"
          >
            <Logo />
          </button>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "text-navy dark:text-sky-100"
                      : "text-navy-muted hover:text-navy dark:text-slate-400 dark:hover:text-sky-100"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-2.5 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-sky-400 to-accent"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <ThemeToggle />
            <Button size="sm" onClick={() => handleNav("contact")}>
              Get in Touch
            </Button>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              className="glass flex h-10 w-10 items-center justify-center rounded-xl text-navy dark:text-sky-100"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-navy/20 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.aside
              className="fixed right-0 top-0 z-50 flex h-full w-[78%] max-w-sm flex-col gap-2 border-l border-white/50 bg-white/80 p-8 pt-24 backdrop-blur-2xl dark:border-white/10 dark:bg-ink-800/90 lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 32 }}
            >
              {NAV_ITEMS.map((item, i) => (
                <motion.button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.05 }}
                  className={cn(
                    "rounded-xl px-4 py-3 text-left text-lg font-medium transition-colors",
                    active === item.id
                      ? "bg-sky-100 text-navy dark:bg-white/10 dark:text-sky-100"
                      : "text-navy-muted hover:bg-sky-50 hover:text-navy dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-sky-100"
                  )}
                >
                  {item.label}
                </motion.button>
              ))}
              <Button
                className="mt-4"
                onClick={() => handleNav("contact")}
              >
                Get in Touch
              </Button>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
