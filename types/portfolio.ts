export type ThemeMode = "light" | "dark";

export type AccentTone = "lavender" | "pink" | "blue" | "peach";

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface PresentationVideo {
  title: string;
  label: string;
  description: string;
  watchUrl: string;
  embedUrl: string;
  startSeconds: number;
  thumbnailSrc: string;
  channelName: string;
}

export interface Project {
  id: string;
  title: string;
  shortLabel?: string;
  description: string;
  bullets?: string[];
  tags: string[];
  accent: "lavender" | "pink" | "blue";
  universeAccent?: "violet" | "amber-green" | "emerald" | "cyan-violet" | "emergency";
  stack?: string[];
  highlights?: string[];
  githubUrl?: string;
  liveUrl?: string;
  liveStatus?: "verified" | "needs-confirmation" | "unverified-content" | "not-provided";
  liveStatusNote?: string;
  screenshots?: ProjectScreenshot[];
  presentationVideo?: PresentationVideo;
  visualType?: "screenshots" | "placeholder" | "marg-network" | "growthtrack-ecosystem" | "grocerystock-logo";
  placeholderTitle?: string;
  placeholderNote?: string;
  imagePath?: string;
  featured?: boolean;
}

export interface HackathonAchievement {
  id: string;
  title: string;
  rankBadge: string;
  result: string;
  location: string;
  description: string;
  project?: string;
  accent: "burgundy" | "amber";
}

export interface EventInvolvement {
  id: string;
  role: string;
  event: string;
  fest: string;
  description: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  metricLabel: string;
  metricValue: string;
  status: "Ongoing" | "Completed";
  accent: "cyan" | "violet";
}

export interface HackathonPhoto {
  src: string;
  alt: string;
  caption: string;
  aspect?: "landscape" | "portrait";
}

export interface HackathonCaseStudy {
  id: "glitch-hunters-hyderabad" | "marg-chandigarh";
  title: string;
  location: string;
  rankBadge: string;
  result: string;
  team?: string;
  projectName: string;
  themeAccent: "cyan-violet" | "emergency";
  problem: string;
  overview: string;
  features: string[];
  contribution: string;
  liveUrl?: string;
  projectScreenshots?: ProjectScreenshot[];
  presentationVideo?: PresentationVideo;
  eventPhotos: HackathonPhoto[];
  missingPhotoLabels: string[];
}

export interface Achievement {
  id: string;
  title: string;
  event: string;
  rank: string;
  year: string;
  description: string;
  project?: string;
  certificatePath?: string;
  photoPath?: string;
}

export interface JourneyMilestone {
  id: string;
  phase: string;
  year: string;
  title: string;
  category: "education" | "project" | "hackathon" | "experience" | "leadership";
  summary: string;
  details: string[];
  accent: AccentTone;
}

export interface CareerJourneyMilestone {
  id: string;
  phase: string;
  categoryLabel: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  editablePrompt: string;
  icon: "compass" | "code" | "layers" | "trophy" | "users" | "target";
  x: number;
  y: number;
  pathFraction: number;
  mobileSide: "left" | "right";
  stateTag?: "current" | "future";
}

export interface AboutProfile {
  eyebrow: string;
  heading: string;
  summary: string;
  technicalFocus: string[];
  academicStatus: string;
  careerDirection: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  kind?: "internship" | "leadership";
  journeyNote?: string;
  sourcePostUrl?: string;
  photos?: HackathonPhoto[];
  summary: string;
  highlights: string[];
}

export interface LeadershipRole {
  id: string;
  title: string;
  organization: string;
  period: string;
  summary: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  fileType: "image" | "pdf";
  imagePath: string;
  issuedDate?: string;
  credentialUrl?: string;
  accent: "rose" | "sage" | "lavender" | "peach" | "champagne" | "slate";
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export interface TechnicalSkillCategory {
  id: string;
  category: string;
  shortNote: string;
  description: string;
  icon: "code" | "layout" | "server" | "database" | "wrench" | "sparkles";
  accent: "blush" | "lavender" | "peach" | "sage" | "champagne" | "rose";
  skills: string[];
  appliedIn?: string;
}

export interface PersonalProfile {
  firstName: string;
  lastName: string;
  fullName: string;
  location: string;
  phone: string;
  phoneHref: string;
  headline: string;
  identity: string;
  intro: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  resumePath: string;
  portraitPath: string;
}
