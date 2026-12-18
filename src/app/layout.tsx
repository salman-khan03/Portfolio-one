import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { PROFILE } from "@/lib/data";
import { BASE_PATH } from "@/lib/paths";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Starfield from "@/components/Starfield";
import ChatWidget from "@/components/ChatWidget";
import Terminal from "@/components/Terminal";
import Reveal from "@/components/Reveal";
import { ProjectModalProvider } from "@/components/ProjectModal";

const description =
  "Portfolio of Salman Aziz Khan, a Computer Science senior graduating May 2027. Backend, full-stack and AI engineering projects with code, tests, demos and an AI Job Fit Agent.";

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.siteUrl || "https://salman-khan03.github.io/Portfolio-one/"),
  title: { default: `${PROFILE.name} — Software Engineer (Backend, Full-Stack & AI)`, template: `%s — ${PROFILE.name}` },
  description,
  authors: [{ name: PROFILE.name }],
  icons: { icon: `${BASE_PATH}/assets/favicon.svg` },
  openGraph: { type: "website", title: `${PROFILE.name} — Software Engineer`, description, images: ["assets/og.png"] },
  twitter: { card: "summary_large_image", title: `${PROFILE.name} — Software Engineer`, description },
};

export const viewport: Viewport = { themeColor: "#050814" };

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  jobTitle: "Software Engineer",
  email: `mailto:${PROFILE.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Houston", addressRegion: "TX", addressCountry: "US" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "North American University" },
  sameAs: [PROFILE.github, PROFILE.linkedin],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      </head>
      <body>
        <Starfield />
        <ProjectModalProvider>
          <Header />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer />
          <ChatWidget />
          <Terminal />
          <Reveal />
        </ProjectModalProvider>
      </body>
    </html>
  );
}
