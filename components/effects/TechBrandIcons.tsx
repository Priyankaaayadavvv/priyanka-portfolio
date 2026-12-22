import type { SVGProps } from "react";

export type TechBrandId =
  | "cpp"
  | "python"
  | "java"
  | "javascript"
  | "typescript"
  | "sql"
  | "html"
  | "css"
  | "react"
  | "nextjs"
  | "nodejs"
  | "github"
  | "git"
  | "vscode"
  | "supabase"
  | "cloud"
  | "openai"
  | "perplexity"
  | "gemini"
  | "microsoft"
  | "aws"
  | "mongodb";

export interface TechBrandMeta {
  id: TechBrandId;
  name: string;
  category: "Language" | "Development" | "AI & Cloud";
  accent: string;
}

export const TECH_BRANDS: Record<TechBrandId, TechBrandMeta> = {
  cpp: { id: "cpp", name: "C++", category: "Language", accent: "#4E78A8" },
  python: { id: "python", name: "Python", category: "Language", accent: "#4B82B0" },
  java: { id: "java", name: "Java", category: "Language", accent: "#C46A4D" },
  javascript: { id: "javascript", name: "JavaScript", category: "Language", accent: "#C89D2B" },
  typescript: { id: "typescript", name: "TypeScript", category: "Language", accent: "#3B74B5" },
  sql: { id: "sql", name: "SQL", category: "Language", accent: "#6B7C96" },
  html: { id: "html", name: "HTML5", category: "Language", accent: "#CC6642" },
  css: { id: "css", name: "CSS3", category: "Language", accent: "#4B7CB8" },
  react: { id: "react", name: "React", category: "Development", accent: "#3C94A8" },
  nextjs: { id: "nextjs", name: "Next.js", category: "Development", accent: "#505056" },
  nodejs: { id: "nodejs", name: "Node.js", category: "Development", accent: "#5B8E56" },
  github: { id: "github", name: "GitHub", category: "Development", accent: "#585360" },
  git: { id: "git", name: "Git", category: "Development", accent: "#CA5D43" },
  vscode: { id: "vscode", name: "VS Code", category: "Development", accent: "#3D7DBB" },
  supabase: { id: "supabase", name: "Supabase", category: "Development", accent: "#3E9B70" },
  cloud: { id: "cloud", name: "Cloud", category: "AI & Cloud", accent: "#5E869E" },
  openai: { id: "openai", name: "OpenAI · ChatGPT", category: "AI & Cloud", accent: "#4C857A" },
  perplexity: { id: "perplexity", name: "Perplexity", category: "AI & Cloud", accent: "#3B7D8C" },
  gemini: { id: "gemini", name: "Google Gemini", category: "AI & Cloud", accent: "#6F6FB2" },
  microsoft: { id: "microsoft", name: "Microsoft", category: "AI & Cloud", accent: "#5980A6" },
  aws: { id: "aws", name: "AWS", category: "AI & Cloud", accent: "#C9853B" },
  mongodb: { id: "mongodb", name: "MongoDB", category: "AI & Cloud", accent: "#4E8E5A" },
};

/**
 * Clean, recognizable brand mark SVGs rendered with zero extra dependencies.
 */
export function TechBrandIcon({
  id,
  className,
  ...props
}: { id: TechBrandId } & SVGProps<SVGSVGElement>) {
  const base = {
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    className,
    "aria-hidden": true as const,
    ...props,
  };

  switch (id) {
    case "react":
      return (
        <svg {...base}>
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.7" stroke="currentColor" strokeWidth="1.45" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.7" stroke="currentColor" strokeWidth="1.45" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.7" stroke="currentColor" strokeWidth="1.45" transform="rotate(120 12 12)" />
        </svg>
      );

    case "nextjs":
      return (
        <svg {...base}>
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M8.5 16.5V7.8l8.1 10.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.6 8v4.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case "python":
      return (
        <svg {...base}>
          <path d="M11.9 3C8.5 3 8.8 4.5 8.8 4.5v2.4h3.9v.9H6.9S4 7.5 4 11s2.5 3.4 2.5 3.4h1.5v-1.9s-.1-2.5 2.5-2.5h4.2s2.3 0 2.3-2.2V5.3S17.4 3 11.9 3zm-1.6 1.6a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z" fill="currentColor" opacity="0.92" />
          <path d="M12.1 21c3.4 0 3.1-1.5 3.1-1.5v-2.4h-3.9v-.9h5.8s2.9.3 2.9-3.2-2.5-3.4-2.5-3.4H16v1.9s.1 2.5-2.5 2.5H9.3S7 14 7 16.2v2.5S6.6 21 12.1 21zm1.6-1.6a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z" fill="currentColor" opacity="0.62" />
        </svg>
      );

    case "javascript":
      return (
        <svg {...base}>
          <rect x="3" y="3" width="18" height="18" rx="3.2" fill="currentColor" opacity="0.16" stroke="currentColor" strokeWidth="1.5" />
          <text x="12" y="16.2" textAnchor="middle" fill="currentColor" fontSize="9.5" fontWeight="800" fontFamily="ui-sans-serif, system-ui, sans-serif">JS</text>
        </svg>
      );

    case "typescript":
      return (
        <svg {...base}>
          <rect x="3" y="3" width="18" height="18" rx="3.2" fill="currentColor" opacity="0.16" stroke="currentColor" strokeWidth="1.5" />
          <text x="12" y="16.2" textAnchor="middle" fill="currentColor" fontSize="9.5" fontWeight="800" fontFamily="ui-sans-serif, system-ui, sans-serif">TS</text>
        </svg>
      );

    case "cpp":
      return (
        <svg {...base}>
          <path d="M12 2.5 20.2 7.2v9.6L12 21.5 3.8 16.8V7.2L12 2.5Z" stroke="currentColor" strokeWidth="1.55" fill="currentColor" fillOpacity="0.1" />
          <text x="12" y="14.9" textAnchor="middle" fill="currentColor" fontSize="7.4" fontWeight="800" fontFamily="ui-sans-serif, system-ui, sans-serif">C++</text>
        </svg>
      );

    case "java":
      return (
        <svg {...base}>
          <path d="M10.4 3.5c1.1 1.3-.9 2.3-.2 3.7M13.6 3.5c1.1 1.3-.9 2.3-.2 3.7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M6.5 10.5h9.5v4.3a4.2 4.2 0 0 1-4.2 4.2h-1.1a4.2 4.2 0 0 1-4.2-4.2v-4.3Z" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.1" />
          <path d="M16 11.4h1.4a2 2 0 0 1 0 4H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M5 20.4h12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case "sql":
      return (
        <svg {...base}>
          <ellipse cx="12" cy="6.2" rx="7" ry="2.7" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.12" />
          <path d="M5 6.2v11.6c0 1.5 3.1 2.7 7 2.7s7-1.2 7-2.7V6.2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M5 12c0 1.5 3.1 2.7 7 2.7s7-1.2 7-2.7" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );

    case "html":
      return (
        <svg {...base}>
          <path d="M4.5 3h15l-1.4 15.2L12 20.8l-6.1-2.6L4.5 3Z" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" fill="currentColor" fillOpacity="0.1" />
          <path d="M8.1 7.6h7.8l-.3 2.5H8.5l.3 2.8h6.4l-.4 3.4-2.8 1-2.8-1-.2-1.9" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "css":
      return (
        <svg {...base}>
          <path d="M4.5 3h15l-1.4 15.2L12 20.8l-6.1-2.6L4.5 3Z" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" fill="currentColor" fillOpacity="0.1" />
          <path d="M8 7.8h8l-.6 3H9.3l-.2 2.2h6l-.4 3.2-2.7 1-2.7-1-.2-1.7" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "nodejs":
      return (
        <svg {...base}>
          <path d="M12 2.5 20.3 7.3v9.4L12 21.5l-8.3-4.8V7.3L12 2.5Z" stroke="currentColor" strokeWidth="1.6" fill="currentColor" fillOpacity="0.1" />
          <text x="12" y="15.1" textAnchor="middle" fill="currentColor" fontSize="6.6" fontWeight="800" fontFamily="ui-sans-serif, system-ui, sans-serif">NODE</text>
        </svg>
      );

    case "github":
      return (
        <svg {...base}>
          <path
            fill="currentColor"
            d="M12 2.6a9.4 9.4 0 0 0-3 18.3c.5.1.7-.2.7-.5v-1.7c-2.6.6-3.2-1.1-3.2-1.1-.4-1.1-1-1.4-1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1 2.8.8.1-.6.3-1 .6-1.3-2.1-.2-4.3-1.1-4.3-4.7 0-1 .4-1.9 1-2.6-.1-.2-.4-1.2.1-2.5 0 0 .8-.3 2.6 1a9 9 0 0 1 4.7 0c1.8-1.2 2.6-1 2.6-1 .5 1.3.2 2.3.1 2.5.6.7 1 1.5 1 2.6 0 3.6-2.2 4.4-4.3 4.7.4.3.7.9.7 1.8v2.6c0 .3.2.6.7.5A9.4 9.4 0 0 0 12 2.6Z"
          />
        </svg>
      );

    case "git":
      return (
        <svg {...base}>
          <rect x="4.5" y="4.5" width="15" height="15" rx="2.8" transform="rotate(45 12 12)" stroke="currentColor" strokeWidth="1.55" fill="currentColor" fillOpacity="0.1" />
          <circle cx="12" cy="8.2" r="1.4" fill="currentColor" />
          <circle cx="12" cy="15.8" r="1.4" fill="currentColor" />
          <circle cx="15.6" cy="12" r="1.4" fill="currentColor" />
          <path d="M12 9.6v4.8M12 9.6l2.6 1.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case "vscode":
      return (
        <svg {...base}>
          <path d="M17.2 3.2 9.6 10.6 5.4 7.5 3.6 8.8 7.5 12l-3.9 3.2 1.8 1.3 4.2-3.1 7.6 7.4L20.4 19V5l-3.2-1.8Z" stroke="currentColor" strokeWidth="1.45" strokeLinejoin="round" fill="currentColor" fillOpacity="0.12" />
          <path d="M17.2 7.5v9L12.1 12l5.1-4.5Z" fill="currentColor" opacity="0.28" />
        </svg>
      );

    case "supabase":
      return (
        <svg {...base}>
          <path d="M13.2 3 5.5 13.3h5.9L10.8 21l7.7-10.3h-5.9L13.2 3Z" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" />
        </svg>
      );

    case "cloud":
      return (
        <svg {...base}>
          <path d="M6.8 18h10.8a3.8 3.8 0 0 0 .6-7.5A5.8 5.8 0 0 0 7.1 9.1 4.4 4.4 0 0 0 6.8 18Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" fill="currentColor" fillOpacity="0.12" />
        </svg>
      );

    case "openai":
      return (
        <svg {...base}>
          <path d="M12 4.2a4.1 4.1 0 0 1 3.7 2.3l2.2 1.3a4 4 0 0 1 1.3 5.5l-.3.5a4 4 0 0 1-3.3 4l-2.2 1.2a4.1 4.1 0 0 1-6.1-1.3l-2.2-1.3a4 4 0 0 1-1.3-5.5l.3-.5a4 4 0 0 1 3.3-4l2.2-1.2A4.1 4.1 0 0 1 12 4.2Z" stroke="currentColor" strokeWidth="1.45" />
          <path d="M12 7.2v4.8l4.1 2.4M12 12l-4.1 2.4M7.9 9.6 12 12l4.1-2.4" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "perplexity":
      return (
        <svg {...base}>
          <path d="M12 3.5v17M5.5 6.8v10.4L12 13l6.5 4.2V6.8L12 11 5.5 6.8Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M5.5 11.2h13M8.2 4.4 12 7.5l3.8-3.1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "gemini":
      return (
        <svg {...base}>
          <path d="M12 2.8c.5 5 4.2 8.7 9.2 9.2-5 .5-8.7 4.2-9.2 9.2-.5-5-4.2-8.7-9.2-9.2 5-.5 8.7-4.2 9.2-9.2Z" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );

    case "microsoft":
      return (
        <svg {...base}>
          <rect x="3.5" y="3.5" width="7.6" height="7.6" rx="1.2" fill="currentColor" opacity="0.92" />
          <rect x="12.9" y="3.5" width="7.6" height="7.6" rx="1.2" fill="currentColor" opacity="0.65" />
          <rect x="3.5" y="12.9" width="7.6" height="7.6" rx="1.2" fill="currentColor" opacity="0.52" />
          <rect x="12.9" y="12.9" width="7.6" height="7.6" rx="1.2" fill="currentColor" opacity="0.78" />
        </svg>
      );

    case "aws":
      return (
        <svg {...base}>
          <text x="12" y="12.2" textAnchor="middle" fill="currentColor" fontSize="8.6" fontWeight="800" fontFamily="ui-sans-serif, system-ui, sans-serif">aws</text>
          <path d="M5.5 15.8c3.6 2.8 9.2 2.8 13 .2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M16.8 15.2 19 16l-.6 2.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "mongodb":
      return (
        <svg {...base}>
          <path d="M12 3s5.5 4.4 5.5 10c0 3.7-2.6 6.2-5.5 7.7C9.1 19.2 6.5 16.7 6.5 13 6.5 7.4 12 3 12 3Z" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" />
          <path d="M12 5.8v14.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
  }
}
