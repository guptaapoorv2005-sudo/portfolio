"use client";
import Link from "next/link";
import { useState } from "react";

type Observation = "Up" | "Down" | "No result";
const options:Observation[]=["Up","Down","No result"];
export default function QuorumLab() {
  const [workers,setWorkers]=useState<Observation[]>(["Up","Down","No result"]);
  const [threshold,setThreshold]=useState(2);
  const up=workers.filter(x=>x==="Up").length, down=workers.filter(x=>x==="Down").length;
  const result=up>=threshold?"Up":down>=threshold?"Down":"Unknown";
  return <section className="quorum shell" aria-labelledby="quorum-heading">
    <div data-reveal><p className="eyeline">Inside Sentinel</p><h2 id="quorum-heading">Is the service<br/><em>down?</em></h2>
      <p>A failed check is one observation. Try changing the three workers’ reports for the same time slot and see how agreement changes the result.</p>
      <Link className="text-link" href="/work/sentinel/">Read the monitoring case study</Link></div>
    <div className="experiment"><div className="experiment-top"><h3>Quorum simulator</h3><label>Votes required <select value={threshold} onChange={e=>setThreshold(Number(e.target.value))}><option value={2}>2 of 3</option><option value={3}>3 of 3</option></select></label></div>
    {workers.map((value,i)=><fieldset key={i}><legend>Worker {String.fromCharCode(65+i)}</legend><div>{options.map(option=><button type="button" key={option} aria-pressed={option===value} onClick={()=>setWorkers(previous=>previous.map((v,j)=>i===j?option:v))}>{option}</button>)}</div></fieldset>)}
    <div className="result" role="status"><p className="eyeline">Slot result</p><strong>{result}</strong><p>{result==="Unknown"?"Neither outcome has enough votes.":(result==="Up"?up:down)+" workers agree on "+result.toLowerCase()+"."}</p></div>
    <p className="lab-note">Illustrative worker reports. Sentinel uses consecutive down slots to open an incident.</p></div>
  </section>;
}
