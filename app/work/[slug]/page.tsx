import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { featured, studies } from "@/lib/studies";
import { sourceUrl } from "@/lib/projects";
import ProjectArt from "@/components/ProjectArt";

type Props = {params:Promise<{slug:string}>};
export const dynamicParams = false;
export const generateStaticParams = () => featured.map(({slug})=>({slug}));
export async function generateMetadata({params}:Props):Promise<Metadata> {
  const {slug}=await params, project=featured.find(p=>p.slug===slug);
  if (!project) return {};
  return {title:project.name+" case study",description:project.summary,alternates:{canonical:"/work/"+slug+"/"}};
}
export default async function CaseStudy({params}:Props) {
  const {slug}=await params;
  const index=featured.findIndex(p=>p.slug===slug);
  if(index<0) notFound();
  const project=featured[index], study=studies[slug], next=featured[(index+1)%featured.length];
  return <>
    <header className="case-hero shell"><div><Link className="eyeline" href="/work/">Project archive / {study.discipline}</Link><h1>{project.name}</h1>
      <p className="deck">{project.summary}</p><div className="case-actions">{project.demo&&<a className="action" href={project.demo}>Open live demo</a>}<a className="text-link" href={sourceUrl(project)}>View source</a></div></div><ProjectArt project={project}/></header>
    <section className="light case-content"><div className="shell case-layout">
      <aside><p className="eyeline">In this study</p><nav aria-label="Case study contents"><a href="#problem">The problem</a><a href="#architecture">Architecture</a><a href="#decision">Design decision</a><a href="#scope">Project scope</a></nav>
        <p className="eyeline">Built with</p><p className="tools-line">{project.stack.join(" · ")}</p></aside>
      <div className="case-reading"><section id="problem" data-reveal><p className="eyeline">The problem</p><h2>{study.question}</h2><p>{study.introduction}</p></section>
        <section id="architecture"><p className="eyeline">Architecture</p><h2>How it works</h2><ol className="flow">{study.flow.map(f=><li key={f}>{f}</li>)}</ol>
        {study.steps.map(([heading,copy])=><article data-reveal key={heading}><h3>{heading}</h3><p>{copy}</p></article>)}</section>
        <section id="decision" data-reveal><p className="eyeline">Design decision</p><blockquote>{study.decision}</blockquote></section>
        <section id="scope" data-reveal><h3>Project scope</h3><p>{study.boundary}</p><a className="text-link" href={sourceUrl(project)+"#readme"}>Read the project documentation</a></section>
      </div>
    </div></section>
    <div className="next-study shell"><p className="eyeline">Next case study</p><Link href={"/work/"+next.slug+"/"}>{next.name}</Link></div>
  </>;
}
