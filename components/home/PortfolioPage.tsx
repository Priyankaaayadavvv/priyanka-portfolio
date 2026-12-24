"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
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
import { ThemePullCord } from "@/components/ui/ThemePullCord";
import { StageSectionFrame } from "@/components/animations/StageSectionFrame";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { CurtainIntro } from "@/components/hero/CurtainIntro";
import { HeroAvatarStage } from "@/components/hero/HeroAvatarStage";
import { LaptopPortalOverlay, type PortalOrigin } from "@/components/hero/LaptopPortalOverlay";
import { LanyardIdCard } from "@/components/about/LanyardIdCard";
import { EducationSection } from "@/components/education/EducationSection";
import { AchievementsShowcase } from "@/components/achievements/AchievementsShowcase";
import { CertificationsSection } from "@/components/certifications/CertificationsSection";
import { ExperienceLeadershipWorld } from "@/components/experience/ExperienceLeadershipWorld";
import { TechnicalSkills } from "@/components/skills/TechnicalSkills";
import { ProjectUniverse } from "@/components/projects/ProjectUniverse";
import { GlassContactPortal } from "@/components/contact/GlassContactPortal";
import { MessageMeSection } from "@/components/contact/MessageMeSection";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { aboutProfile, personalProfile } from "@/data/portfolio";
import { EASE_EDITORIAL } from "@/lib/motion";

export function PortfolioPage() {
  const heroRef = useRef<HTMLElement>(null);
  const avatarWrapRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotionSafe();
  const [sentCount, setSentCount] = useState(0);
  const [portalActive, setPortalActive] = useState(false);
  const [portalOrigin, setPortalOrigin] = useState<PortalOrigin | null>(null);

  const launchLaptopPortal = useCallback(
    (originEl?: HTMLElement | null) => {
      if (portalActive) return;
      const targetEl =
        originEl ??
        avatarWrapRef.current?.querySelector<HTMLElement>(".hero-polaroid-card") ??
        avatarWrapRef.current;

      if (reduceMotion) {
        document.getElementById("projects")?.scrollIntoView({ behavior: "auto", block: "start" });
        return;
      }

      if (targetEl) {
        const rect = targetEl.getBoundingClientRect();
        setPortalOrigin({
          left: rect.left,
          top: rect.top,
          width: rect.width,
          height: rect.height,
        });
      } else {
        setPortalOrigin(null);
      }
      setPortalActive(true);
    },
    [portalActive, reduceMotion]
  );

  const handlePortalArrive = useCallback(() => {
    const el = document.getElementById("projects");
    if (el) {
      el.scrollIntoView({ behavior: "auto", block: "start" });
    } else {
      window.location.hash = "projects";
    }
  }, []);

  const handlePortalComplete = useCallback(() => {
    setPortalActive(false);
  }, []);

  // Short one-time layered 3D entrance for section headings (never hides text)
  useEffect(() => {
    if (reduceMotion) return;
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>(".section-header-clean, .orbit-section-header")
    );
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-heading-3d-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    nodes.forEach((el) => {
      el.classList.add("heading-3d-target");
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [reduceMotion]);

  function handleExploreProjectsClick(event: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    launchLaptopPortal();
  }

  // Subtle single focal transition from Hero laptop avatar toward About
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const sceneY = useTransform(heroScroll, [0, 1], [0, 64]);
  const sceneRotateY = useTransform(heroScroll, [0, 1], [0, -8]);
  const sceneScale = useTransform(heroScroll, [0, 1], [1, 0.94]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <CurtainIntro />
      <LaptopPortalOverlay
        active={portalActive}
        origin={portalOrigin}
        onArrive={handlePortalArrive}
        onComplete={handlePortalComplete}
      />
      <Navbar />
      <ThemePullCord />

      <main id="main-content" className="portfolio-main">
        {/* 1. Home — One clean focal point: laptop avatar polaroid + bold type */}
        <section ref={heroRef} id="home" className="hero arch-hero hero-scrapbook">
          <div className="arch-hero-inner">
            <div className="arch-hero-copy">
              <div className="arch-status-line">
                <span className="arch-status-dot" aria-hidden="true" />
                <span>{personalProfile.location}</span>
              </div>

              <h1 className="arch-hero-title">
                {personalProfile.firstName} {personalProfile.lastName}
              </h1>

              <p className="arch-hero-headline hand-underline-wrap">
                <span>{personalProfile.headline}</span>
                <svg className="hand-underline-svg is-hero" viewBox="0 0 320 14" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M 3 9 Q 86 2, 168 9 T 317 6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </p>

              <p className="arch-hero-role">{personalProfile.identity}</p>
              <p className="arch-hero-intro">{personalProfile.intro}</p>

              <div className="hero-actions arch-hero-actions">
                <Button
                  variant="primary"
                  size="lg"
                  href="#projects"
                  onClick={handleExploreProjectsClick}
                  rightIcon={<ArrowDown size={16} />}
                >
                  Explore Projects
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  href={personalProfile.resumePath}
                  download
                  rightIcon={<Download size={16} />}
                >
                  Resume
                </Button>
                <Button
                  variant="ghost"
                  size="lg"
                  href="#contact"
                  rightIcon={<ArrowUpRight size={16} />}
                >
                  Contact
                </Button>
              </div>
            </div>

            <motion.div
              ref={avatarWrapRef}
              className="hero-clean-focal"
              style={
                reduceMotion
                  ? undefined
                  : { y: sceneY, rotateY: sceneRotateY, scale: sceneScale, transformPerspective: 1200 }
              }
            >
              <HeroAvatarStage onEnterPortal={launchLaptopPortal} />
            </motion.div>
          </div>

          <div className="arch-hero-bar">
            <a className="arch-scroll-cue hand-arrow-link" href="#about" aria-label="Scroll to About">
              <span>Scroll to explore</span>
              <svg className="hand-arrow-svg" viewBox="0 0 36 18" fill="none" aria-hidden="true">
                <path d="M2 9 C11 7, 21 10, 32 9 M25 3 L33 9 L25 15" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <div className="arch-quick-links">
              <a href={personalProfile.linkedinUrl} target="_blank" rel="noreferrer noopener">
                LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a href={personalProfile.githubUrl} target="_blank" rel="noreferrer noopener">
                GitHub <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* 2. About — Swinging, Draggable, Flippable 3D Lanyard ID Card */}
        <section id="about" className="section arch-band-alt about-section about-exhibition">
          <div className="about-exhibit-grid about-lanyard-grid">
            <LanyardIdCard />

            <motion.div
              className="about-exhibit-copy about-glass-card"
              initial={reduceMotion ? false : { opacity: 0.35, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.48, ease: EASE_EDITORIAL }}
            >
              <header className="section-header-clean">
                <h2 className="hand-underline-wrap">
                  <span>{aboutProfile.heading}</span>
                  <svg className="hand-underline-svg" viewBox="0 0 220 14" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M 3 10 Q 62 3, 125 9 T 217 6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </h2>
              </header>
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
                Explore My Projects <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </motion.div>
          </div>
        </section>

        {/* 3. Education */}
        <StageSectionFrame>
          <EducationSection />
        </StageSectionFrame>

        {/* 4. Projects — 360° Orbit + Stack View Switch */}
        <StageSectionFrame>
          <ProjectUniverse />
        </StageSectionFrame>

        {/* 5. Experience — 3D Turning Folio Book + Taped Polaroid Photos */}
        <StageSectionFrame>
          <ExperienceLeadershipWorld />
        </StageSectionFrame>

        {/* 6. Skills — Draggable 3D Stickers + Readable List */}
        <StageSectionFrame>
          <TechnicalSkills />
        </StageSectionFrame>

        {/* 7. Achievements — 3D Trophy Shelf */}
        <StageSectionFrame>
          <AchievementsShowcase />
        </StageSectionFrame>

        {/* 8. Certificates — Fanned 3D Deck with Real Thumbnails */}
        <StageSectionFrame>
          <CertificationsSection />
        </StageSectionFrame>

        {/* GitHub Highlight Band */}
        <section className="section github-section arch-band-alt">
          <div className="github-card">
            <div>
              <h2>GitHub repositories</h2>
              <p>Browse my public code, experiments, and project repositories directly on GitHub.</p>
            </div>
            <Button
              variant="primary"
              size="lg"
              href={personalProfile.githubUrl}
              target="_blank"
              leftIcon={<GitBranch size={17} />}
              rightIcon={<ArrowUpRight size={15} />}
              className="github-cta"
            >
              Visit GitHub
            </Button>
          </div>
        </section>

        {/* 9. Contact — 3D Envelope + Direct Links */}
        <footer id="contact" className="editorial-footer arch-footer">
          <div className="footer-inner">
            <div className="footer-top">
              <div className="footer-brand-block">
                <Logo className="footer-logo" />
                <p className="footer-location">
                  <MapPin size={14} aria-hidden="true" />
                  <span>{personalProfile.location}</span>
                </p>
                <GlassContactPortal sentCount={sentCount} />
              </div>

              <div className="ed-footer-right">
                <p className="footer-statement">
                  Let’s connect and build<br />
                  something thoughtful.
                </p>
                <div className="ed-footer-actions">
                  <a href={`mailto:${personalProfile.email}`} className="ed-footer-mail-btn">
                    <Mail size={15} aria-hidden="true" />
                    <span>Send an email</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  <CopyEmailButton />
                </div>
              </div>
            </div>

            <div className="footer-contact-grid">
              <a href={`mailto:${personalProfile.email}`} className="footer-contact-item">
                <span className="footer-contact-label">Email</span>
                <span className="footer-contact-value">
                  <Mail size={15} aria-hidden="true" />
                  {personalProfile.email}
                </span>
              </a>

              {personalProfile.phone && (
                <a href={personalProfile.phoneHref} className="footer-contact-item">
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
              >
                <span className="footer-contact-label">LinkedIn</span>
                <span className="footer-contact-value">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
              >
                <span className="footer-contact-label">GitHub</span>
                <span className="footer-contact-value">
                  <GitBranch size={15} aria-hidden="true" />
                  github.com/Priyankaaayadavvv
                  <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        </footer>

        {/* 10. Message Me — Last Section (Web3Forms Chat Box) */}
        <MessageMeSection onMessageSent={() => setSentCount((c) => c + 1)} />
      </main>

      <div className="arch-subfooter">
        <div className="arch-subfooter-inner">
          <span>© {personalProfile.fullName}</span>
          <a href="#home" className="footer-top-link">
            Back to top <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </>
  );
}
