"use client";
import { useState } from "react";
import Link from "next/link";
import { projects, sourceUrl } from "@/lib/projects";

const categories = ["All","AI & search","Infrastructure","Applications","Experiments"];
export default function Archive({studySlugs}:{studySlugs:string[]}) {
  const [query,setQuery]=useState(""), [category,setCategory]=useState("All");
  const terms=query.toLowerCase().trim().split(/\s+/);
  const matches=projects.filter(p=>{
    const haystack=[p.name,p.summary,p.category,...p.stack].join(" ").toLowerCase();
    return (category==="All" || category===p.category) && terms.every(t=>haystack.includes(t));
  });
  return <div className="archive">
    <div className="filters"><label>Find a project<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Name, technology, or topic"/></label>
      <div role="group" aria-label="Project categories">{categories.map(c=><button key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div></div>
    <p className="count" aria-live="polite">{matches.length} of {projects.length} projects</p>
    {matches.map(p=><article className="archive-row" key={p.slug}><div><p className="eyeline">{p.category}{p.fork?" / Fork":""}</p><h2>{p.name}</h2></div>
      <div><p>{p.summary}</p>{p.stack.length>0&&<p className="tools-line">{p.stack.join(" · ")}</p>}</div>
      <div className="row-links">{studySlugs.includes(p.slug)&&<Link href={"/work/"+p.slug+"/"}>Case study</Link>}{p.demo&&<a href={p.demo}>Live demo</a>}<a href={sourceUrl(p)}>Source</a></div></article>)}
    {!matches.length && <div className="empty"><p>No matching projects.</p><button className="action" onClick={()=>{setQuery("");setCategory("All");}}>Clear filters</button></div>}
  </div>;
}
