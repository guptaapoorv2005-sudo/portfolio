import Link from "next/link";
import QuorumLab from "@/components/QuorumLab";
import SignalTour from "@/components/SignalTour";
import ProjectArt from "@/components/ProjectArt";
import { featured, studies } from "@/lib/studies";
import { profile, projects } from "@/lib/projects";

export default function Home() {
  return <>
    <SignalTour/>
    <section className="work-section light" id="work"><div className="shell">
      <div className="section-title" data-reveal><div><p className="eyeline">Engineering portfolio</p><h2>Selected <em>work.</em></h2></div><Link className="text-link" id="archive" href="/work/">All {projects.length} projects</Link></div>
      <div className="feature-grid">{featured.map(p=><article key={p.slug} data-reveal>
        <Link className="feature" href={"/work/"+p.slug+"/"}>
          <ProjectArt project={p}/><p className="eyeline">{studies[p.slug].discipline}</p><h3>{p.name}</h3><p className="feature-summary">{p.summary}</p><span className="text-link">Read case study</span>
        </Link>
      </article>)}</div>
    </div></section>
    <QuorumLab/>
    <section className="profile-strip shell" id="about" data-reveal>
      <div><p className="eyeline">Background</p><h2>Behind the<br/><em>systems.</em></h2></div>
      <div><p className="intro-text">I’m a full-stack developer in New Delhi, studying Information Technology at MSIT. I like the problems that show up between a user action and a reliable result.</p>
        <p>At Vedic India, that meant connecting checkout, payments, and order management. At Geek Room’s MSIT chapter, it meant leading and mentoring a community of more than 150 members.</p>
        <Link className="action secondary" href="/about/">Experience &amp; background</Link></div>
    </section>
    <section className="contact" id="contact"><div className="shell" data-reveal><p className="eyeline">Contact</p>
      <h2>Get in <em>touch.</em></h2><p>Have a role, a project, or a question about one of these systems?</p>
      <a className="email" href={"mailto:"+profile.email}>{profile.email}</a></div></section>
  </>;
}
