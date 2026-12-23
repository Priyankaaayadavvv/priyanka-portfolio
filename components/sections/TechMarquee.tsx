"use client";

import { TechBrandIcon, type TechBrandId } from "@/components/effects/TechBrandIcons";

const MARQUEE_ITEMS: Array<{ id: TechBrandId; label: string }> = [
  { id: "react", label: "React" },
  { id: "nextjs", label: "Next.js" },
  { id: "typescript", label: "TypeScript" },
  { id: "javascript", label: "JavaScript" },
  { id: "python", label: "Python" },
  { id: "java", label: "Java" },
  { id: "nodejs", label: "Node.js" },
  { id: "supabase", label: "Supabase" },
  { id: "sql", label: "SQL & DBMS" },
  { id: "mongodb", label: "MongoDB" },
  { id: "aws", label: "AWS" },
  { id: "git", label: "Git" },
  { id: "github", label: "GitHub" },
  { id: "openai", label: "OpenAI APIs" },
  { id: "gemini", label: "Gemini" },
  { id: "perplexity", label: "Perplexity" },
  { id: "html", label: "HTML5" },
  { id: "css", label: "CSS3" },
  { id: "vscode", label: "VS Code" },
];

/**
 * Crisp border-ruled editorial marquee ribbon right beneath the Hero.
 * Pauses seamlessly on hover and respects prefers-reduced-motion.
 */
export function TechMarquee() {
  return (
    <div className="ed-marquee-band" aria-label="Core technologies and tools">
      <div className="ed-marquee-track">
        {[0, 1].map((dup) => (
          <ul
            key={dup}
            className="ed-marquee-row"
            aria-hidden={dup === 1 ? "true" : undefined}
          >
            {MARQUEE_ITEMS.map((item) => (
              <li key={`${dup}-${item.id}`} className="ed-marquee-item">
                <TechBrandIcon id={item.id} className="ed-marquee-icon" />
                <span>{item.label}</span>
                <i className="ed-marquee-sep" aria-hidden="true" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
