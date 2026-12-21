import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PRIYANKA YADAV | Software Engineer & CS Student",
  description:
    "Personal portfolio of PRIYANKA YADAV — Mumbai, India. Computer Science Engineering student and aspiring Software Engineer.",
  keywords: [
    "PRIYANKA YADAV",
    "Priyanka Yadav",
    "Mumbai, India",
    "Software Engineer",
    "Computer Science Student",
    "Portfolio",
  ],
  openGraph: {
    title: "PRIYANKA YADAV | Software Engineer",
    description:
      "I turn curiosity into code, and ideas into impact. Based in Mumbai, India.",
    type: "website",
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem("theme");
    document.documentElement.dataset.theme = stored === "light" || stored === "dark" ? stored : "dark";
  } catch (e) {
    document.documentElement.dataset.theme = "dark";
  }
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
