import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/lib/projects";

export const metadata:Metadata={title:"Experience and background",description:"Apoorv Gupta’s freelance work, technical interests, education, and community leadership.",alternates:{canonical:"/about/"}};
const practice=[
  ["Search & AI","Break a repository into passages, retrieve by meaning and identifier, and give the reader a route back to the source.","RepoInsight","repoinsight"],
  ["Distributed processing","Coordinate workers, handle retries, and keep an incident and its notification consistent across failures.","Sentinel","sentinel"],
  ["Voice & concurrency","Turn speech into a proposed action, ask for confirmation, then revalidate before committing a booking.","Voxora","voxora"]
];
export default function About() {
  return <><header className="shell page about-head"><p className="eyeline">New Delhi, India</p><h1>About <em>Apoorv.</em></h1>
    <p className="deck">I’m a full-stack developer interested in what happens after somebody clicks, speaks, or asks a question. My work moves between interfaces, background jobs, and the databases that keep them in agreement.</p><a className="action secondary" download href={profile.resume}>Download résumé</a></header>
    <div className="light"><div className="shell details">
      <section data-reveal><div><p className="eyeline">Experience</p><h2>Client work.</h2></div><div><p className="eyeline">Freelance · July–August 2026</p><h3>Full-stack developer, Vedic India</h3>
      <p>I built a wellness storefront with Next.js and the MERN stack. The work covered the shopping journey from browsing products and managing a cart to Razorpay checkout and order management.</p>
      <p>For customer accounts I implemented JWT authentication, Google OAuth, refresh-token rotation, and password recovery. That connected the storefront’s purchase flow with the account a customer returns to afterward.</p></div></section>
      <section data-reveal><div><p className="eyeline">Community</p><h2>Leading at MSIT.</h2></div><div><h3>Geek Room chapter president</h3>
      <p>At the MSIT chapter I led and mentored 150+ members across technical initiatives. My role brought developer community work alongside my own engineering projects.</p>
      <h3>Education</h3><p>B.Tech in Information Technology, Maharaja Surajmal Institute of Technology, New Delhi. Enrolled August 2024. CGPA 8.65/10.</p></div></section>
      <section data-reveal><div><p className="eyeline">Practice</p><h2>Problem solving.</h2></div><div><p>Competitive programming is another part of my practice. These are the figures recorded in my résumé.</p>
      <dl className="scores"><div><dt>LeetCode</dt><dd>600+ solved · 1803 rating · top 8%</dd></div><div><dt>Codeforces</dt><dd>Pupil · 1241 rating</dd></div><div><dt>CodeChef</dt><dd>2-star · 1534 rating</dd></div></dl></div></section>
      <section><div><p className="eyeline">Engineering toolkit</p><h2>In use.</h2></div><div>{practice.map(([title,body,project,slug])=><article data-reveal key={slug}><h3>{title}</h3><p>{body}</p><Link className="text-link" href={"/work/"+slug+"/"}>{project} case study</Link></article>)}
      <p className="tools-line">TypeScript · JavaScript · Python · C/C++ · React · Next.js · Express · FastAPI · PostgreSQL · MongoDB · Redis · Docker · GitHub Actions</p></div></section>
    </div></div></>;
}
