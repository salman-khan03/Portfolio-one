import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { PROFILE } from "@/lib/data";
import { BASE_PATH } from "@/lib/paths";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Background from "@/components/motion/Background";
import SmoothScroll from "@/components/motion/SmoothScroll";
import ScrollProgress from "@/components/motion/ScrollProgress";
import Cursor from "@/components/motion/Cursor";
import Motion from "@/components/motion/Motion";
import ChatWidget from "@/components/ChatWidget";
import Terminal from "@/components/Terminal";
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

export const viewport: Viewport = { themeColor: "#07080a" };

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
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet" />
        {/* Lets CSS hide animated content before the first paint (only when JS runs). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');setTimeout(function(){if(!window.__motionReady)document.documentElement.classList.add('no-motion')},3000)" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      </head>
      <body>
        <Background />
        <SmoothScroll />
        <ScrollProgress />
        <Cursor />
        <ProjectModalProvider>
          <Header />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer />
          <ChatWidget />
          <Terminal />
          <Motion />
        </ProjectModalProvider>
      </body>
    </html>
  );
}
