import type { Metadata } from "next";
import localFont from "next/font/local";
import { profile } from "@/lib/projects";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import "./globals.css";

const interTight = localFont({
  src: "./fonts/inter-tight-latin-wght-normal.woff2",
  variable: "--font-inter-tight",
  weight: "100 900",
  display: "swap",
});

const ibmPlexMono = localFont({
  src: "./fonts/ibm-plex-mono-latin-400-normal.woff2",
  variable: "--font-ibm-plex-mono",
  weight: "400",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://apoorv-gupta-work.felinewombat4.chatgpt.site"),
  title: {default:"Apoorv Gupta — Full-stack Developer",template:"%s · Apoorv Gupta"},
  description:"Apoorv Gupta’s engineering portfolio. Explore code retrieval, distributed monitoring, real-time voice, and the design decisions behind each project.",
};

export default function Layout({children}:{children:React.ReactNode}) {
  return <html lang="en" className={`${interTight.variable} ${ibmPlexMono.variable}`}><body id="top">
    <a className="skip" href="#main">Skip to content</a>
    <header className="mast">
      <div className="shell mast-inner">
        <a className="brand" href="/" aria-label="Apoorv Gupta, home">{profile.name}</a>
        <nav aria-label="Main navigation">
          <a href="/#work">Work</a>
          <a href="/#about">About</a>
          <a href="/#contact">Contact</a>
          <a className="resume" download href={profile.resume}>
            Résumé
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4" />
            </svg>
          </a>
        </nav>
      </div>
    </header>
    <main id="main" tabIndex={-1}>{children}</main>
    <Footer />
    <Reveal/>
  </body></html>;
}
