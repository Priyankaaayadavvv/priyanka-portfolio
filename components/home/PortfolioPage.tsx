"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  GitBranch,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { Navbar } from "@/components/navigation/Navbar";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { CursorSpotlight } from "@/components/animations/CursorSpotlight";
import { TextReveal } from "@/components/animations/TextReveal";
import { KineticHeading } from "@/components/animations/KineticHeading";
import { DepthImageFrame } from "@/components/animations/DepthImageFrame";
import { ParallaxLayer } from "@/components/animations/ParallaxLayer";
import { SpotlightSurface } from "@/components/animations/SpotlightSurface";
import { SectionConnector } from "@/components/animations/SectionConnector";
import { AtmosphereCanvas } from "@/components/effects/AtmosphereCanvas";
import { ClickEffectsEngine } from "@/components/effects/ClickEffectsEngine";
import { SectionTechBackdrop } from "@/components/effects/SectionTechBackdrop";
import { DevWorkspace3D } from "@/components/hero/DevWorkspace3D";
import { HeroTechUniverse } from "@/components/hero/HeroTechUniverse";
import { HeroNameTyper } from "@/components/hero/HeroNameTyper";
import { EducationSection } from "@/components/education/EducationSection";
import { AchievementsShowcase } from "@/components/achievements/AchievementsShowcase";
import { CertificationsSection } from "@/components/certifications/CertificationsSection";
import { ExperienceLeadershipWorld } from "@/components/experience/ExperienceLeadershipWorld";
import { TechnicalSkills } from "@/components/skills/TechnicalSkills";
import { ProjectUniverse } from "@/components/projects/ProjectUniverse";
import { GlassContactPortal } from "@/components/contact/GlassContactPortal";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { aboutProfile, personalProfile } from "@/data/portfolio";
import { EASE_EDITORIAL } from "@/lib/motion";

function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(25);
  const reduceMotion = useReducedMotionSafe();
  const onDoneRef = useRef(onDone);

  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    const durationMs = reduceMotion ? 120 : 420;
    const interval = window.setInterval(() => {
      setProgress((value) => {
        const next = Math.min(value + 30, 100);
        if (next >= 100) window.clearInterval(interval);
        return next;
      });
    }, 85);
    const timeout = window.setTimeout(() => {
      onDoneRef.current();
    }, durationMs);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      className="loading-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: reduceMotion ? 1 : 1.02 }}
      transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
    >
      <div className="loader-mark">
        <Logo compact />
      </div>
      <div className="loader-name">{personalProfile.fullName}</div>
      <div className="loader-line">
        <motion.span animate={{ width: `${progress}%` }} transition={{ duration: 0.12 }} />
      </div>
      <p>{personalProfile.location}</p>
    </motion.div>
  );
}

export function PortfolioPage() {
  const [loading, setLoading] = useState(true);
  const reduceMotion = useReducedMotionSafe();
  const handleLoadingDone = useCallback(() => setLoading(false), []);

  const rawPx = useMotionValue(0.5);
  const rawPy = useMotionValue(0.5);
  const heroPx = useSpring(rawPx, { stiffness: 90, damping: 24, mass: 0.7 });
  const heroPy = useSpring(rawPy, { stiffness: 90, damping: 24, mass: 0.7 });

  const handleHeroPointerMove = (event: MouseEvent<HTMLElement>) => {
    if (reduceMotion) return;
    if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    rawPx.set(Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)));
    rawPy.set(Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height)));
  };

  const handleHeroPointerLeave = () => {
    rawPx.set(0.5);
    rawPy.set(0.5);
  };

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingScreen onDone={handleLoadingDone} />}
      </AnimatePresence>

      {/* Subtle pastel ambient background & delicate click ripples */}
      <AtmosphereCanvas />
      <ClickEffectsEngine />
      <CursorSpotlight />
      <Navbar />

      <main className="portfolio-main">
        {/* Hero */}
        <section
          id="home"
          className="hero hero-cinematic"
          onMouseMove={handleHeroPointerMove}
          onMouseLeave={handleHeroPointerLeave}
        >
          <div className="hero-aurora aurora-1" aria-hidden="true" />
          <div className="hero-aurora aurora-2" aria-hidden="true" />
          <div className="hero-aurora aurora-3" aria-hidden="true" />
          <HeroTechUniverse pointerX={heroPx} pointerY={heroPy} />
          <div className="hero-floating-shapes" aria-hidden="true">
            <ParallaxLayer offset={-26} className="hero-shape shape-ring" >
              <span />
            </ParallaxLayer>
            <ParallaxLayer offset={32} className="hero-shape shape-diamond">
              <span />
            </ParallaxLayer>
            <ParallaxLayer offset={-18} className="hero-shape shape-orb">
              <span />
            </ParallaxLayer>
          </div>

          <div className="hero-cinematic-grid">
            <div className="hero-copy">
              <motion.div
                className="availability"
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.04, ease: EASE_EDITORIAL }}
              >
                <i aria-hidden="true" />
                <span>{personalProfile.location}</span>
                <span className="availability-sep" aria-hidden="true">·</span>
                <span>Open to internships</span>
              </motion.div>

              <p className="hero-kicker">Hello, I’m</p>

              <KineticHeading direction="right" distance={18} className="hero-title-wrap">
                <h1 className="hero-display-title">
                  <HeroNameTyper name={personalProfile.firstName} />
                  <TextReveal immediate delay={0.95}>
                    <strong>{personalProfile.lastName}</strong>
                  </TextReveal>
                </h1>
              </KineticHeading>

              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24, ease: EASE_EDITORIAL }}
              >
                <p className="headline">
                  I turn curiosity into code,<br />
                  and ideas into impact.
                </p>

                <p className="identity">
                  Software Engineer <b>·</b> Computer Science Student <b>·</b> Developer
                </p>

                <p className="intro">
                  Third-year Computer Science Engineering student building practical,
                  user-focused full-stack web applications with React, Next.js, Node.js,
                  and Supabase.
                </p>

                <div className="hero-actions">
                  <Button
                    variant="primary"
                    size="lg"
                    magnetic
                    href="#projects"
                    rightIcon={<ArrowDown size={16} />}
                  >
                    Explore Projects
                  </Button>
                  <Button
                    variant="secondary"
                    size="lg"
                    magnetic
                    href={personalProfile.resumePath}
                    download
                    rightIcon={<Download size={16} />}
                  >
                    Resume
                  </Button>
                  <Button
                    variant="ghost"
                    size="lg"
                    magnetic
                    href="#contact"
                    rightIcon={<ArrowUpRight size={16} />}
                  >
                    Contact
                  </Button>
                </div>
              </motion.div>
            </div>

            {/* Warm editorial floating developer workspace card */}
            <motion.div
              className="hero-sculpture-slot"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.14, ease: EASE_EDITORIAL }}
            >
              <DevWorkspace3D />
            </motion.div>
          </div>

          <div className="hero-bottom-bar">
            <a className="scroll-cue" href="#about" aria-label="Scroll to About">
              <span>Scroll to explore</span>
              <ArrowDown size={14} />
            </a>
            <div className="hero-quick-links">
              <a href={personalProfile.linkedinUrl} target="_blank" rel="noreferrer noopener">
                LinkedIn <ArrowUpRight size={13} />
              </a>
              <a href={personalProfile.githubUrl} target="_blank" rel="noreferrer noopener">
                GitHub <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </section>

        <SectionConnector label="About" />

        {/* About */}
        <section id="about" className="section about-section about-exhibition">
          <SectionTechBackdrop variant="code-syntax" />
          <Reveal className="about-exhibit-grid">
            <div className="about-portrait-pedestal">
              <ParallaxLayer offset={-20} className="portrait-back-card" aria-hidden="true">
                <span />
              </ParallaxLayer>
              <DepthImageFrame className="portrait-frame portrait-exhibit-frame" maxTilt={8}>
                <div className="portrait-mat">
                  <Image
                    src={personalProfile.portraitPath}
                    alt={personalProfile.fullName}
                    width={672}
                    height={605}
                    priority
                    className="portrait-image"
                  />
                </div>
              </DepthImageFrame>
              <div className="portrait-caption-tag">
                <MapPin size={12} aria-hidden="true" />
                <span>{personalProfile.location}</span>
              </div>
            </div>

            <div className="about-exhibit-copy">
              <SectionHeading
                eyebrow={aboutProfile.eyebrow}
                title={aboutProfile.heading}
              />
              <p className="about-summary-text">{aboutProfile.summary}</p>

              <div className="about-meta-card">
                <div className="about-meta-row">
                  <span className="about-meta-label">Academic</span>
                  <span className="about-meta-value">{aboutProfile.academicStatus}</span>
                </div>
                <div className="about-meta-divider" aria-hidden="true" />
                <div className="about-meta-row">
                  <span className="about-meta-label">Direction</span>
                  <span className="about-meta-value">{aboutProfile.careerDirection}</span>
                </div>
              </div>

              <div className="about-focus-block">
                <span className="about-focus-label">Technical Focus</span>
                <div className="about-focus-list">
                  {aboutProfile.technicalFocus.map((item) => (
                    <Badge key={item} tone="lavender" size="md">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>

              <a className="text-link" href="#projects">
                Explore My Projects <ArrowUpRight size={15} />
              </a>
            </div>
          </Reveal>
        </section>

        <SectionConnector label="Education" />

        {/* Education */}
        <EducationSection />

        <SectionConnector label="Projects" />

        {/* Single 360° Orbit Project Showcase */}
        <ProjectUniverse />

        <SectionConnector label="Experience & Leadership" />

        {/* Experience & Leadership */}
        <ExperienceLeadershipWorld />

        <SectionConnector label="Technical Skills" />

        {/* Unified Interactive Technical Skills Explorer */}
        <TechnicalSkills />

        <SectionConnector label="Achievements" />

        {/* Achievements */}
        <AchievementsShowcase />

        <SectionConnector label="Certifications" />

        {/* Verified Certifications */}
        <CertificationsSection />

        <SectionConnector label="Open Source" />

        {/* GitHub Highlight Band */}
        <section className="section github-section">
          <Reveal>
            <SpotlightSurface className="github-card">
              <div>
                <span className="eyebrow github-eyebrow">Open source</span>
                <h2>GitHub repositories</h2>
                <p>Browse my public code, experiments, and project repositories on GitHub.</p>
              </div>
              <Button
                variant="primary"
                size="lg"
                magnetic
                href={personalProfile.githubUrl}
                target="_blank"
                leftIcon={<GitBranch size={17} />}
                rightIcon={<ArrowUpRight size={15} />}
                className="github-cta"
              >
                Visit GitHub
              </Button>
            </SpotlightSurface>
          </Reveal>
        </section>
      </main>

      {/* Contact Footer */}
      <footer id="contact" className="editorial-footer">
        <SectionTechBackdrop variant="signal-arcs" />
        <div className="footer-grid-accent" aria-hidden="true" />
        <div className="footer-inner">
          <div className="footer-top">
            <div className="footer-brand-block">
              <Logo className="footer-logo" />
              <p className="footer-location">
                <MapPin size={14} aria-hidden="true" />
                <span>{personalProfile.location}</span>
              </p>
              <GlassContactPortal />
            </div>
            <KineticHeading direction="left" distance={18} className="footer-statement-wrap">
              <p className="footer-statement">
                Let’s connect & build<br />
                <strong>something thoughtful.</strong>
              </p>
            </KineticHeading>
          </div>

          <div className="footer-contact-grid">
            <a href={`mailto:${personalProfile.email}`} className="footer-contact-item">
              <span className="footer-contact-label">Email</span>
              <span className="footer-contact-value">
                <Mail size={15} aria-hidden="true" />
                {personalProfile.email}
              </span>
            </a>

            <a href={personalProfile.phoneHref} className="footer-contact-item">
              <span className="footer-contact-label">Phone</span>
              <span className="footer-contact-value">
                <Phone size={15} aria-hidden="true" />
                {personalProfile.phone}
              </span>
            </a>

            <a
              href={personalProfile.linkedinUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="footer-contact-item"
            >
              <span className="footer-contact-label">LinkedIn</span>
              <span className="footer-contact-value">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                <span style={{ whiteSpace: "nowrap" }}>in/priyanka-yadav-1b3a7b338</span>
                <ArrowUpRight size={14} aria-hidden="true" style={{ flexShrink: 0 }} />
              </span>
            </a>

            <a
              href={personalProfile.githubUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="footer-contact-item"
            >
              <span className="footer-contact-label">GitHub</span>
              <span className="footer-contact-value">
                <GitBranch size={15} aria-hidden="true" />
                github.com/Priyankaaayadavvv
                <ArrowUpRight size={14} aria-hidden="true" />
              </span>
            </a>
          </div>

          <div className="footer-bottom">
            <span>© {personalProfile.fullName}</span>
            <a href="#home" className="footer-top-link">
              Back to top <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
