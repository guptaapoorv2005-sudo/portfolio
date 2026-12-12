import Image from "next/image";
import type { Project } from "@/lib/projects";

export default function ProjectArt({project}:{project:Project}) {
  if (project.image) return <div className="art"><Image src={project.image} alt="" width={1200} height={760} sizes="(max-width: 760px) 95vw, 45vw"/></div>;
  return <div aria-hidden="true" className={"art drawn " + (project.slug === "dukaanai" ? "ledger-art" : "stroke-art")}>
    {Array.from({length:24},(_,i)=><i key={i} style={{"--i":i} as React.CSSProperties}/>)}
  </div>;
}
