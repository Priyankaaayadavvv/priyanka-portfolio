"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { EASE_SMOOTH } from "@/lib/motion";
import { cn } from "@/lib/utils";

const links = [
  ["Home", "home"],
  ["About", "about"],
  ["Education", "education"],
  ["Project Lab", "projects"],
  ["Experience", "experience"],
  ["Skills", "skills"],
  ["Journey", "journey"],
  ["Achievements", "achievements"],
  ["Certifications", "certifications"],
  ["Contact", "contact"],
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotionSafe();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -55%" }
    );

    links.forEach(([, id]) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen((wasOpen) => {
          if (wasOpen) menuButtonRef.current?.focus();
          return false;
        });
      }
    };
    window.addEventListener("keydown", handleEscape);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header className={cn("nav-shell", scrolled && "is-scrolled")}>
      <nav className="navbar" aria-label="Primary navigation">
        <Logo />

        <div className="nav-links" role="list">
          {links.map(([label, id]) => {
            const isActive = active === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn("nav-link", isActive && "active")}
              >
                <span>{label}</span>
                {isActive && !reduceMotion && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="nav-active-bar"
                    transition={{ duration: 0.32, ease: EASE_SMOOTH }}
                  />
                )}
                {isActive && reduceMotion && <span className="nav-active-bar" />}
              </a>
            );
          })}
        </div>

        <div className="nav-actions">
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            className="menu-button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <ScrollProgress />
      </nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              aria-hidden="true"
              className="mobile-menu-backdrop"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              id="mobile-nav-drawer"
              className="mobile-menu"
              role="dialog"
              aria-label="Mobile navigation"
              initial={reduceMotion ? false : { opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.24, ease: EASE_SMOOTH }}
            >
              {links.map(([label, id], index) => {
                const isActive = active === id;
                return (
                  <a
                    key={id}
                    href={`#${id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(isActive && "active")}
                    onClick={() => setOpen(false)}
                  >
                    <span className="mobile-nav-index">{String(index + 1).padStart(2, "0")}</span>
                    <span>{label}</span>
                  </a>
                );
              })}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
