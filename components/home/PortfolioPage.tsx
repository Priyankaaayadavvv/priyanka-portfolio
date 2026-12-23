"use client";

import Image from "next/image";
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
import { DepthImageFrame } from "@/components/animations/DepthImageFrame";
import { HeroRoutingGraphLoader } from "@/components/hero/HeroRoutingGraphLoader";
import { EducationSection } from "@/components/education/EducationSection";
import { AchievementsShowcase } from "@/components/achievements/AchievementsShowcase";
import { CertificationsSection } from "@/components/certifications/CertificationsSection";
import { ExperienceLeadershipWorld } from "@/components/experience/ExperienceLeadershipWorld";
import { TechnicalSkills } from "@/components/skills/TechnicalSkills";
import { ProjectUniverse } from "@/components/projects/ProjectUniverse";
import { aboutProfile, personalProfile } from "@/data/portfolio";

export function PortfolioPage() {
  return (
    <>
      <Navbar />

      <main className="portfolio-main">
        {/* Hero — Text and buttons paint immediately; Three.js graph lazy-loads */}
        <section id="home" className="hero arch-hero">
          <div className="arch-hero-inner">
            <div className="arch-hero-copy">
              <div className="arch-status-line">
                <span className="arch-status-dot" aria-hidden="true" />
                <span>{personalProfile.location}</span>
              </div>

              <h1 className="arch-hero-title">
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

            <div className="arch-hero-visual">
              <HeroRoutingGraphLoader />
            </div>
          </div>

          <div className="arch-hero-bar">
            <a className="arch-scroll-cue" href="#projects" aria-label="Scroll to Projects">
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

        {/* Projects — Restored & upgraded 360° Orbit with GrowthTrack first */}
        <ProjectUniverse />

        {/* About */}
        <section id="about" className="section arch-band-alt about-section about-exhibition">
          <Reveal className="about-exhibit-grid">
            <div className="about-portrait-pedestal">
              <DepthImageFrame className="portrait-frame portrait-exhibit-frame" maxTilt={5}>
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

        {/* Experience & Leadership */}
        <ExperienceLeadershipWorld />

        {/* Technical Skills Explorer */}
        <TechnicalSkills />

        {/* Achievements */}
        <AchievementsShowcase />

        {/* Credentials Library */}
        <CertificationsSection />

        {/* GitHub Highlight Band */}
        <section className="section github-section arch-band-alt">
          <div className="github-card">
            <div>
              <span className="eyebrow github-eyebrow">Open source</span>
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
      </main>

      {/* High-Contrast Dark Anchor Footer */}
      <footer id="contact" className="editorial-footer arch-footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div className="footer-brand-block">
              <Logo className="footer-logo" />
              <p className="footer-location">
                <MapPin size={14} aria-hidden="true" />
                <span>{personalProfile.location}</span>
              </p>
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
