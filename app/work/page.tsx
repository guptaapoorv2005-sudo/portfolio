import type { Metadata } from "next";
import Archive from "@/components/Archive";
import { featured } from "@/lib/studies";

export const metadata:Metadata={title:"Project archive",description:"Browse Apoorv’s software projects and filter by technology or engineering discipline.",alternates:{canonical:"/work/"}};
export default function Work() {
  return <section className="light page"><div className="shell"><p className="eyeline">Portfolio / Work</p><h1>Project <em>archive.</em></h1>
    <p className="deck">Five engineering case studies, alongside applications, experiments, and forks. Search the collection by problem or technology.</p>
    <Archive studySlugs={featured.map(project=>project.slug)}/></div></section>;
}
