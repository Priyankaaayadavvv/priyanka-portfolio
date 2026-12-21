"use client";

import { motion } from "framer-motion";
import {
  Award,
  BarChart3,
  BrainCircuit,
  Cloud,
  Database,
  ShieldCheck,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { SpotlightSurface } from "@/components/animations/SpotlightSurface";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { certificationsList } from "@/data/portfolio";
import { EASE_EDITORIAL } from "@/lib/motion";
import { cn } from "@/lib/utils";

const CERT_META: Record<
  string,
  { icon: typeof Award; accent: "cyan" | "violet" | "coral" | "emerald" | "amber" }
> = {
  "ibm-data-analysis-python": { icon: BarChart3, accent: "cyan" },
  "cisco-ethical-hacker": { icon: ShieldCheck, accent: "emerald" },
  "datacamp-ml-engineer": { icon: BrainCircuit, accent: "violet" },
  "aws-genai-foundations": { icon: Cloud, accent: "amber" },
  "nptel-dbms": { icon: Database, accent: "coral" },
};

/**
 * Certifications showcase displaying the five approved certifications
 * with exact names and organizations — zero invented dates, IDs, or links.
 */
export function CertificationsSection() {
  const reduceMotion = useReducedMotionSafe();

  return (
    <section
      id="certifications"
      className="section certifications-section"
      aria-label="Certifications"
    >
      <div className="cert-bg-glow" aria-hidden="true" />

      <Reveal>
        <SectionHeading
          eyebrow="Certifications"
          title="Verified learning & credentials"
          description="Core certifications spanning data analysis, cybersecurity, machine learning, generative AI, and database management."
          index="08"
          className="mb-12"
        />

        <div className="cert-grid">
          {certificationsList.map((cert, idx) => {
            const meta = CERT_META[cert.id] ?? { icon: Award, accent: "cyan" };
            const Icon = meta.icon;

            return (
              <motion.div
                key={cert.id}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.48,
                  delay: Math.min(idx * 0.06, 0.28),
                  ease: EASE_EDITORIAL,
                }}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                className={cn(
                  "cert-card-wrap",
                  idx >= 3 && "is-row-two"
                )}
              >
                <SpotlightSurface
                  className={cn("cert-card", `cert-accent-${meta.accent}`)}
                >
                  <div className="cert-card-top">
                    <span className="cert-icon-box" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                    <span className="cert-index">0{idx + 1}</span>
                  </div>

                  <div className="cert-card-body">
                    <span className="cert-issuer-pill">{cert.issuer}</span>
                    <h3>{cert.title}</h3>
                  </div>

                  <div className="cert-card-footer" aria-hidden="true">
                    <span className="cert-accent-bar" />
                    <Award size={14} className="cert-seal-icon" />
                  </div>
                </SpotlightSurface>
              </motion.div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
