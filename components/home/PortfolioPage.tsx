"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  GitBranch,
  Mail,
  MapPin,
  Phone,
  Volume2,
  VolumeX,
} from "lucide-react";
import { Navbar } from "@/components/navigation/Navbar";
import { JourneyLine3D } from "@/components/navigation/JourneyLine3D";
import { StageSectionFrame } from "@/components/animations/StageSectionFrame";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { DepthImageFrame } from "@/components/animations/DepthImageFrame";
import { CurtainIntro } from "@/components/hero/CurtainIntro";
import { HeroAvatarStage } from "@/components/hero/HeroAvatarStage";
import { HeroRoutingGraphLoader } from "@/components/hero/HeroRoutingGraphLoader";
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

const INTRO_CAPTIONS = [
  "Hi, my name is Priyanka Yadav.",
  "I'm a third-year Computer Science student and full-stack developer.",
  "Welcome to my portfolio!",
] as const;

export function PortfolioPage() {
  const heroRef = useRef<HTMLElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const reduceMotion = useReducedMotionSafe();

  const [sentCount, setSentCount] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [muted, setMuted] = useState(false);
  const [captionIdx, setCaptionIdx] = useState(0);

  // Signature scroll moment: connected Hero 3D scene glides, tilts, and scales smoothly into About
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const sceneY = useTransform(heroScroll, [0, 1], [0, 96]);
  const sceneRotateY = useTransform(heroScroll, [0, 1], [0, -14]);
  const sceneRotateX = useTransform(heroScroll, [0, 1], [0, 10]);
  const sceneScale = useTransform(heroScroll, [0, 1], [1, 0.9]);
  const sceneOpacity = useTransform(heroScroll, [0, 0.88, 1], [1, 0.92, 0.65]);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
        audioRef.current = null;
      }
    };
  }, []);

  const handleStartIntroAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    const audio = new Audio("/audio/intro.mp3");
    audio.preload = "auto";
    audio.muted = false;
    audioRef.current = audio;

    audio.ontimeupdate = () => {
      const dur = audio.duration || 8.0;
      const pct = audio.currentTime / Math.max(0.1, dur);
      if (pct < 0.3) setCaptionIdx(0);
      else if (pct < 0.78) setCaptionIdx(1);
      else setCaptionIdx(2);
    };

    audio.onplay = () => {
      setMuted(false);
      setIsSpeaking(true);
      setCaptionIdx(0);
    };

    audio.onended = () => {
      setIsSpeaking(false);
    };

    audio.onerror = () => {
      setIsSpeaking(false);
    };

    void audio.play().catch(() => {
      setIsSpeaking(false);
    });
  }, []);

  const handleSkipIntro = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsSpeaking(false);
  }, []);

  const handleToggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const next = !audio.muted;
    audio.muted = next;
    setMuted(next);
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <CurtainIntro
        onStartIntroAudio={handleStartIntroAudio}
        onSkipIntro={handleSkipIntro}
      />

      <Navbar />
      <JourneyLine3D />

      {/* Minimal mute icon + short live caption bar shown ONLY while intro.mp3 plays */}
      <AnimatePresence>
        {isSpeaking && (
          <motion.div
            className="intro-audio-bar"
            role="region"
            aria-label="Intro audio caption"
            aria-live="polite"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 12 }}
            transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
          >
            <button
              type="button"
              onClick={handleToggleMute}
              className="intro-mute-btn"
              aria-label={muted ? "Unmute intro audio" : "Mute intro audio"}
              aria-pressed={muted}
            >
              {muted ? <VolumeX size={15} aria-hidden="true" /> : <Volume2 size={15} aria-hidden="true" />}
            </button>
            <span className="intro-caption-text">{INTRO_CAPTIONS[captionIdx]}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <main id="main-content" className="portfolio-main">
        {/* 1. Home — Previous avatar seated with laptop + Three.js routing graph */}
        <section ref={heroRef} id="home" className="hero arch-hero hero-immersive hero-cinema">
          <div className="hero-cinema-spotlight" aria-hidden="true" />
          <div className="arch-hero-inner">
            <div className="arch-hero-copy">
              <div className="arch-status-line">
                <span className="arch-status-dot" aria-hidden="true" />
                <span>{personalProfile.location}</span>
              </div>

              <h1 className="arch-hero-title hero-cinema-title">
                {personalProfile.firstName} {personalProfile.lastName}
              </h1>

              <p className="arch-hero-headline">
                {personalProfile.headline}
              </p>

              <p className="arch-hero-role">
                {personalProfile.identity}
              </p>

              <p className="arch-hero-intro">
                {personalProfile.intro}
              </p>

              <div className="hero-actions arch-hero-actions">
                <Button
                  variant="primary"
                  size="lg"
                  href="#projects"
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

            {/* Connected 3D Scene: Smooth scroll transition into About */}
            <motion.div
              className="hero-3d-scene"
              style={
                reduceMotion
                  ? undefined
                  : {
                      y: sceneY,
                      rotateY: sceneRotateY,
                      rotateX: sceneRotateX,
                      scale: sceneScale,
                      opacity: sceneOpacity,
                      transformPerspective: 1200,
                      transformStyle: "preserve-3d",
                    }
              }
            >
              <div className="hero-graph-layer">
                <HeroRoutingGraphLoader />
              </div>
              <div className="hero-avatar-layer">
                <HeroAvatarStage isSpeaking={isSpeaking && !muted} />
              </div>
            </motion.div>
          </div>

          <div className="arch-hero-bar">
            <a className="arch-scroll-cue" href="#about" aria-label="Scroll to About">
              <span>Scroll to explore</span>
              <ArrowDown size={14} aria-hidden="true" />
            </a>
            <div className="arch-quick-links">
              <a
                href={personalProfile.linkedinUrl}
                target="_blank"
                rel="noreferrer noopener"
              >
                LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a
                href={personalProfile.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
              >
                GitHub <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* 2. About — Restored exactly from backup 505068e (large layered real photo) */}
        <section id="about" className="section arch-band-alt about-section about-exhibition">
          <div className="about-exhibit-grid">
            <div className="about-portrait-pedestal about-depth-stack">
              <span className="portrait-depth-plate plate-rear" aria-hidden="true" />
              <span className="portrait-depth-plate plate-mid" aria-hidden="true" />
              <DepthImageFrame className="portrait-frame portrait-exhibit-frame" maxTilt={8}>
                <div className="portrait-mat">
                  <Image
                    src={personalProfile.portraitPath}
                    alt={personalProfile.fullName}
                    width={672}
                    height={605}
                    loading="lazy"
                    className="portrait-image"
                  />
                </div>
              </DepthImageFrame>
              <div className="portrait-caption-tag portrait-float-tag">
                <MapPin size={12} aria-hidden="true" />
                <span>{personalProfile.location}</span>
              </div>
            </div>

            <motion.div
              className="about-exhibit-copy about-glass-card"
              initial={reduceMotion ? false : { opacity: 0.35, x: 22 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.52, ease: EASE_EDITORIAL }}
            >
              <header className="section-header-clean">
                <h2>{aboutProfile.heading}</h2>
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

        {/* 3. Education — Scroll-Drawing 3D Path */}
        <StageSectionFrame>
          <EducationSection />
        </StageSectionFrame>

        {/* 4. Projects — Deeper Cinematic 360° Orbit + X-Ray */}
        <StageSectionFrame>
          <ProjectUniverse />
        </StageSectionFrame>

        {/* 5. Experience & Leadership — 3D Turning Folio Book */}
        <StageSectionFrame>
          <ExperienceLeadershipWorld />
        </StageSectionFrame>

        {/* 6. Skills — Interactive 3D Constellation + Project Highlighting */}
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

        {/* 9. Contact — Restored & Upgraded 3D Envelope + Direct Links */}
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
