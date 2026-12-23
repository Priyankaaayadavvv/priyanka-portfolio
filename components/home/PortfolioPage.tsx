"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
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
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { Reveal } from "@/components/animations/Reveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { KineticHeading } from "@/components/animations/KineticHeading";
import { DepthImageFrame } from "@/components/animations/DepthImageFrame";
import { ParallaxLayer } from "@/components/animations/ParallaxLayer";
import { SpotlightSurface } from "@/components/animations/SpotlightSurface";
import { EditorialCursor } from "@/components/effects/EditorialCursor";
import { PrismaticField } from "@/components/effects/PrismaticField";
import { CursorGlow } from "@/components/effects/CursorGlow";
import { HeroAvatarStage } from "@/components/hero/HeroAvatarStage";
import { HeroNameTyper } from "@/components/hero/HeroNameTyper";
import { TechMarquee } from "@/components/sections/TechMarquee";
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
  const [progress, setProgress] = useState(24);
  const reduceMotion = useReducedMotionSafe();
  const onDoneRef = useRef(onDone);

  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    const durationMs = reduceMotion ? 100 : 420;
    const interval = window.setInterval(() => {
      setProgress((v) => {
        const next = Math.min(v + 30, 100);
        if (next >= 100) window.clearInterval(interval);
        return next;
      });
    }, 80);
    const timeout = window.setTimeout(() => onDoneRef.current(), durationMs);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      className="loading-screen ed-preloader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: reduceMotion ? 0 : -18 }}
      transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
      onClick={() => onDoneRef.current()}
      role="status"
      aria-label="Loading portfolio"
    >
      <span className="ed-preloader-name">{personalProfile.fullName}</span>
      <div className="ed-preloader-bar">
        <motion.span animate={{ width: `${progress}%` }} transition={{ duration: 0.14 }} />
      </div>
      <span className="ed-preloader-meta">{personalProfile.location} · Portfolio</span>
    </motion.div>
  );
}

export function PortfolioPage() {
  const [loading, setLoading] = useState(true);
  const reduceMotion = useReducedMotionSafe();
  const handleLoadingDone = useCallback(() => setLoading(false), []);

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingScreen onDone={handleLoadingDone} />}
      </AnimatePresence>

      {/* Soft atmospheric studio lighting, cursor reflection & precision cursor */}
      <PrismaticField />
      <CursorGlow />
      <EditorialCursor />
      <Navbar />

      <main className="portfolio-main">
        {/* Hero — Crisp Editorial Composition × Real-Time 3D Sculpture */}
        <section id="home" className="hero ed-hero">
          <div className="ed-hero-grid-bg" aria-hidden="true" />

          <div className="ed-hero-inner">
            <div className="ed-hero-copy">
              <motion.div
                className="availability ed-status-pill"
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.05, ease: EASE_EDITORIAL }}
              >
                <i aria-hidden="true" />
                <span>{personalProfile.location}</span>
                <span aria-hidden="true">·</span>
                <span>Open to internships</span>
              </motion.div>

              <p className="hero-kicker ed-kicker">Hello, I’m</p>

              <KineticHeading direction="right" distance={16} className="hero-title-wrap">
                <h1 className="ed-hero-title">
                  <HeroNameTyper name={personalProfile.firstName} />
                  <TextReveal immediate delay={0.85}>
                    <strong>{personalProfile.lastName}</strong>
                  </TextReveal>
                </h1>
              </KineticHeading>

              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.22, ease: EASE_EDITORIAL }}
              >
                <p className="ed-hero-headline">
                  I turn <em>curiosity</em> into <em>code</em>,<br />
                  and ideas into <em>impact</em>.
                </p>

                <p className="ed-hero-role">
                  Software Engineer <b>·</b> Computer Science Student <b>·</b> Full-Stack Developer
                </p>

                <p className="ed-hero-intro">
                  Third-year Computer Science Engineering student building practical,
                  user-focused full-stack applications with React, Next.js, Node.js,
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

            {/* Original 3D-Rendered Matte Developer Avatar */}
            <motion.div
              className="ed-hero-stage-slot"
              initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.72, delay: 0.14, ease: EASE_EDITORIAL }}
            >
              <HeroAvatarStage />
            </motion.div>
          </div>

          <div className="hero-bottom-bar ed-hero-bar">
            <a className="scroll-cue" href="#about" aria-label="Scroll to About">
              <span>Scroll to explore</span>
              <ArrowDown size={14} />
            </a>
            <div className="hero-quick-links">
              <a
                href={personalProfile.linkedinUrl}
                target="_blank"
                rel="noreferrer noopener"
                data-cursor="OPEN"
              >
                LinkedIn <ArrowUpRight size={13} />
              </a>
              <a
                href={personalProfile.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                data-cursor="OPEN"
              >
                GitHub <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </section>

        {/* Infinite Border-Ruled Editorial Tech Marquee */}
        <TechMarquee />

        {/* About — Alternating Clean Band */}
        <section id="about" className="section ed-band-a about-section about-exhibition">
          <Reveal className="about-exhibit-grid">
            <div className="about-portrait-pedestal">
              <ParallaxLayer offset={-16} className="portrait-back-card" aria-hidden="true">
                <span />
              </ParallaxLayer>
              <DepthImageFrame className="portrait-frame portrait-exhibit-frame" maxTilt={7}>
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
                    <Badge key={item} tone="neutral" size="md">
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

        {/* Education */}
        <EducationSection />

        {/* Projects — Single 360° Orbit Showcase */}
        <ProjectUniverse />

        {/* Experience & Leadership */}
        <ExperienceLeadershipWorld />

        {/* Unified Interactive Technical Skills Explorer */}
        <TechnicalSkills />

        {/* Achievements */}
        <AchievementsShowcase />

        {/* Interactive Credentials Library (8 Real Certificates, 5 Verified Official Links) */}
        <CertificationsSection />

        {/* GitHub Highlight Band */}
        <section className="section github-section ed-band-a">
          <Reveal>
            <SpotlightSurface className="github-card">
              <div>
                <span className="eyebrow github-eyebrow">Open source</span>
                <h2>GitHub repositories</h2>
                <p>Browse my public code, experiments, and project repositories directly on GitHub.</p>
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

      {/* High-Contrast Editorial Contact Footer */}
      <footer id="contact" className="editorial-footer ed-footer">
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

            <div className="ed-footer-right">
              <KineticHeading direction="left" distance={16} className="footer-statement-wrap">
                <p className="footer-statement">
                  Let’s connect &amp; build<br />
                  <strong>something thoughtful.</strong>
                </p>
              </KineticHeading>
              <div className="ed-footer-actions">
                <a href={`mailto:${personalProfile.email}`} className="ed-footer-mail-btn" data-cursor="OPEN">
                  <Mail size={15} aria-hidden="true" />
                  <span>Send an email</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <CopyEmailButton />
              </div>
            </div>
          </div>

          <div className="footer-contact-grid">
            <a href={`mailto:${personalProfile.email}`} className="footer-contact-item" data-cursor="OPEN">
              <span className="footer-contact-label">Email</span>
              <span className="footer-contact-value">
                <Mail size={15} aria-hidden="true" />
                {personalProfile.email}
              </span>
            </a>

            {personalProfile.phone && (
              <a href={personalProfile.phoneHref} className="footer-contact-item" data-cursor="OPEN">
                <span className="footer-contact-label">Phone</span>
                <span className="footer-contact-value">
                  <Phone size={15} aria-hidden="true" />
                  {personalProfile.phone}
                </span>
              </a>
            )}

            <a
              href={personalProfile.linkedinUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="footer-contact-item"
              data-cursor="OPEN"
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
                <span>in/priyanka-yadav-1b3a7b338</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </span>
            </a>

            <a
              href={personalProfile.githubUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="footer-contact-item"
              data-cursor="OPEN"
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
