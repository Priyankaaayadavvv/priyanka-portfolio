"use client";

import { useState } from "react";
import { ArrowLeft, ArrowUpRight, Layers, Sparkles } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  Container,
  Logo,
  Modal,
  SectionHeading,
  ThemeToggle,
} from "@/components/ui";
import { Interactive3DCard } from "@/components/three/Interactive3DCard";
import { Reveal } from "@/components/animations/Reveal";
import { JourneyMilestoneMarker } from "@/components/journey/JourneyMilestoneMarker";
import {
  JourneyInfoCard,
  type JourneyInfoCardData,
} from "@/components/journey/JourneyInfoCard";

const colorTokens = [
  { name: "Canvas Ground", varName: "--bg-canvas", hexLight: "#F3F5FA", hexDark: "#070811" },
  { name: "Surface Plane", varName: "--bg-surface", hexLight: "#FFFFFF", hexDark: "#111426" },
  { name: "Neon / Crisp Cyan", varName: "--accent-primary", hexLight: "#0284C7", hexDark: "#22D3EE" },
  { name: "Electric Violet", varName: "--accent-secondary", hexLight: "#7C3AED", hexDark: "#A855F7" },
  { name: "Vivid Coral", varName: "--accent-coral", hexLight: "#EA580C", hexDark: "#FF6B4A" },
  { name: "Chrome Silver", varName: "--accent-chrome", hexLight: "#CBD5E1", hexDark: "#DCE4F2" },
  { name: "Primary Ink", varName: "--text-primary", hexLight: "#0B0F1F", hexDark: "#F2F6FF" },
  { name: "Secondary Ink", varName: "--text-secondary", hexLight: "#3E465F", hexDark: "#B7C1D9" },
  { name: "Border Line", varName: "--border-subtle", hexLight: "rgba(11,15,31,0.11)", hexDark: "rgba(183,193,217,0.14)" },
];

const sampleMilestones: Array<JourneyInfoCardData & { status: "completed" | "current" | "upcoming" }> = [
  {
    id: "m-1",
    year: "Foundation",
    category: "Completed State",
    title: "Completed Milestone Foundation",
    summary: "Demonstrates the completed marker state and pastel-glass floating card transition.",
    highlights: ["Hover on desktop or tap on mobile", "Keyboard focus activates smoothly"],
    accent: "lavender",
    status: "completed",
  },
  {
    id: "m-2",
    year: "Active",
    category: "Current State",
    title: "Current Milestone Marker",
    summary: "Highlights the active milestone ring glow and smooth AnimatePresence card swap.",
    highlights: ["CSS 3D perspective & depth tokens", "Respects reduced-motion preferences"],
    accent: "blue",
    status: "current",
  },
  {
    id: "m-3",
    year: "Next",
    category: "Upcoming State",
    title: "Upcoming Milestone Marker",
    summary: "Prepared state for future milestones along the Phase 4 3D winding road.",
    highlights: ["Accessible aria-pressed state", "Touch-friendly hit target"],
    accent: "pink",
    status: "upcoming",
  },
];

export function DesignSystemShowcase() {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>(sampleMilestones[1].id);
  const activeMilestone =
    sampleMilestones.find((item) => item.id === activeId) ?? sampleMilestones[0];

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-glass)] backdrop-blur-lg">
        <Container className="flex h-16 items-center justify-between gap-2 sm:gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <Logo />
            <span className="hidden sm:inline-flex">
              <Badge tone="lavender" size="sm">
                Design System
              </Badge>
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <Button
              variant="ghost"
              size="sm"
              href="/"
              leftIcon={<ArrowLeft size={14} />}
              className="whitespace-nowrap"
            >
              <span className="sm:hidden">Home</span>
              <span className="hidden sm:inline">Back to Home</span>
            </Button>
            <ThemeToggle showLabel />
          </div>
        </Container>
      </header>

      <main className="py-14">
        <Container className="space-y-20">
          <Reveal>
            <SectionHeading
              as="h1"
              eyebrow="Visual Identity · Pastel 3D Dreamscape"
              title="Design System & Reusable Foundations"
              description="Coordinated pastel glass palette tokens, offline-safe editorial typography scale, accessible UI primitives, 3D tilt cards, modal foundation, and interactive journey-map preparation."
              index="DS"
            />
          </Reveal>

          {/* Color Palette */}
          <Reveal>
            <SectionHeading eyebrow="01 · Palette" title="Light & Dark Theme Tokens" className="mb-8" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {colorTokens.map((token) => (
                <Card key={token.varName} surface="elevated" padding="sm" className="flex items-center gap-4">
                  <div
                    className="h-14 w-14 shrink-0 rounded-[var(--radius-md)] border border-[var(--border-subtle)] shadow-[var(--shadow-xs)]"
                    style={{ background: `var(${token.varName})` }}
                  />
                  <div className="min-w-0">
                    <p className="font-medium text-[var(--text-primary)]">{token.name}</p>
                    <p className="truncate font-[family-name:var(--font-mono)] text-xs text-[var(--text-muted)]">
                      {token.varName}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                      Light {token.hexLight} · Dark {token.hexDark}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </Reveal>

          {/* Typography Scale */}
          <Reveal>
            <SectionHeading eyebrow="02 · Typography" title="Offline System Type Scale" className="mb-8" />
            <Card surface="default" padding="lg" className="space-y-6">
              <div>
                <span className="type-label">Display · --text-hero</span>
                <p className="type-display mt-2">PRIYANKA YADAV</p>
              </div>
              <div className="border-t border-[var(--border-subtle)] pt-5">
                <span className="type-label">Heading 1 · --text-h1</span>
                <p className="type-h1 mt-1">I turn curiosity into code.</p>
              </div>
              <div className="border-t border-[var(--border-subtle)] pt-5">
                <span className="type-label">Heading 2 & Body · --text-h2 / --text-body-lg</span>
                <p className="type-h2 mt-1">Thoughtful engineering with pastel depth</p>
                <p className="type-body-lg mt-2 max-w-2xl">
                  Built with deterministic offline system font stacks so builds never rely on external font servers.
                </p>
              </div>
            </Card>
          </Reveal>

          {/* Buttons, Badges & Modal */}
          <Reveal>
            <SectionHeading eyebrow="03 · Primitives" title="Buttons, Badges & Modal Foundation" className="mb-8" />
            <div className="grid gap-6 lg:grid-cols-2">
              <Card surface="default" padding="lg" className="space-y-6">
                <div>
                  <p className="type-label mb-3">Button Variants</p>
                  <div className="flex flex-wrap gap-3">
                    <Button variant="primary" rightIcon={<ArrowUpRight size={15} />}>Primary</Button>
                    <Button variant="pastel" leftIcon={<Sparkles size={15} />}>Pastel</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="ghost">Ghost</Button>
                  </div>
                </div>
                <div>
                  <p className="type-label mb-3">Badge Tones</p>
                  <div className="flex flex-wrap gap-2">
                    <Badge tone="neutral">Neutral</Badge>
                    <Badge tone="lavender" dot>Lavender</Badge>
                    <Badge tone="blue" dot>Muted Blue</Badge>
                    <Badge tone="pink" dot>Subtle Pink</Badge>
                    <Badge tone="peach">Peach</Badge>
                    <Badge tone="outline">Outline</Badge>
                  </div>
                </div>
              </Card>

              <Card surface="subtle" padding="lg" className="flex flex-col justify-between gap-6">
                <div>
                  <p className="type-label">Accessible Dialog</p>
                  <h3 className="type-h3 mt-2">Modal Foundation</h3>
                  <p className="type-body mt-2">
                    Supports Escape-key dismissal, backdrop click, scroll lock, and automatic focus restoration.
                  </p>
                </div>
                <div>
                  <Button variant="primary" onClick={() => setModalOpen(true)}>
                    Open Modal Preview
                  </Button>
                </div>
              </Card>
            </div>
          </Reveal>

          {/* 3D Interaction System */}
          <Reveal>
            <SectionHeading eyebrow="04 · 3D Depth" title="Interactive 3D Card System" className="mb-8" />
            <div className="grid gap-6 md:grid-cols-3">
              {(["lavender", "blue", "pink"] as const).map((tone, idx) => (
                <Interactive3DCard key={tone} className="p-6">
                  <div className="flex items-center justify-between">
                    <Badge tone={tone} dot>3D Tilt · 0{idx + 1}</Badge>
                    <Layers size={18} className="text-[var(--text-muted)]" />
                  </div>
                  <h3 className="type-h3 mt-5">Perspective Layer</h3>
                  <p className="mt-2 text-sm text-ink-muted">
                    Move your pointer across this card to test smooth Framer Motion spring tilt and subtle pastel sheen.
                  </p>
                </Interactive3DCard>
              ))}
            </div>
          </Reveal>

          {/* Journey Map Design Preparation */}
          <Reveal>
            <SectionHeading
              eyebrow="05 · Journey Preparation"
              title="3D Winding-Road Milestone Foundations"
              description="Hover, focus, or tap any milestone marker to preview the floating information card transition prepared for Phase 4."
              className="mb-8"
            />
            <div className="journey-road-surface grid gap-6 rounded-[var(--radius-xl)] p-6 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:p-8">
              <div className="flex flex-col gap-3">
                {sampleMilestones.map((item) => (
                  <JourneyMilestoneMarker
                    key={item.id}
                    label={item.title}
                    year={item.year}
                    status={item.status}
                    active={activeId === item.id}
                    onActivate={() => setActiveId(item.id)}
                  />
                ))}
              </div>
              <JourneyInfoCard milestone={activeMilestone} />
            </div>
          </Reveal>
        </Container>
      </main>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Accessible Modal Foundation"
        subtitle="Phase 2 dialog primitive ready for project details and certificate previews"
      >
        <p className="type-body">
          This modal uses design-system surface tokens, locks background scrolling while open, dismisses on Escape or backdrop click, and restores keyboard focus to the trigger button when closed.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setModalOpen(false)}>Close</Button>
          <Button variant="pastel" onClick={() => setModalOpen(false)}>Confirmed</Button>
        </div>
      </Modal>
    </div>
  );
}
