import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/lib/projects";
import Reveal from "@/components/Reveal";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://apoorv-gupta-work.felinewombat4.chatgpt.site"),
  title: {default:"Apoorv Gupta — Full-stack Developer",template:"%s · Apoorv Gupta"},
  description:"Apoorv Gupta’s engineering portfolio. Explore code retrieval, distributed monitoring, real-time voice, and the design decisions behind each project.",
};

export default function Layout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>
    <a className="skip" href="#main">Skip to content</a>
    <header className="mast"><div className="shell mast-inner">
      <Link className="brand" href="/" aria-label="Apoorv Gupta, home"><i aria-hidden="true"><b/><b/><b/><b/><b/></i><span>Apoorv Gupta</span></Link>
      <nav aria-label="Main navigation"><Link href="/work/">Work</Link><Link href="/about/">About</Link><Link href="/#contact">Contact</Link></nav>
      <a className="resume" download href={profile.resume}>Résumé</a>
    </div></header>
    <main id="main">{children}</main>
    <footer className="footer shell"><span>Apoorv Gupta · New Delhi</span><div><a href={profile.github}>GitHub</a><a href={profile.linkedin}>LinkedIn</a><a href={"mailto:"+profile.email}>Email</a></div></footer>
    <Reveal/>
  </body></html>;
}
