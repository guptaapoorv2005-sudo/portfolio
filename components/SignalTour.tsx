"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useMotionValue, useReducedMotion } from "motion/react";
import Waveform from "./Waveform";

const scenes = [
  {id:"intro", label:"Intro", kicker:"Full-stack developer", title:["Apoorv","Gupta."], body:"I build software for the moments when a search needs evidence, an outage needs a second opinion, or a booking needs confirmation.", cta:"Explore my work", href:"#work", signal:"Phase portrait"},
  {id:"code", label:"Code search", kicker:"RepoInsight / Retrieval", title:["Inside the","codebase."], body:"Ask where a feature lives. Background workers index the repository, then keyword and vector search bring the relevant code into the answer.", cta:"Read RepoInsight", href:"/work/repoinsight/", signal:"Layered index"},
  {id:"uptime", label:"Uptime", kicker:"Sentinel / Reliability", title:["Reading an","outage."], body:"One timeout is ambiguous. Regional workers compare observations from the same instant before an incident opens and an alert goes out.", cta:"Read Sentinel", href:"/work/sentinel/", signal:"Correlated traces"},
  {id:"voice", label:"Voice", kicker:"Voxora / Conversation", title:["From voice","to booking."], body:"A caller asks for a time. The receptionist reads it back, waits for confirmation, and checks the slot again before saving the appointment.", cta:"Read Voxora", href:"/work/voxora/", signal:"Voice envelope"},
];

export default function SignalTour() {
  const region = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const progress = useMotionValue(0);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    const section = region.current, stage = frame.current;
    if (!section || !stage) return;
    let raf = 0;
    function update() {
      raf = 0;
      if (!section || !stage) return;
      const stickyTop = parseFloat(getComputedStyle(stage).top) || 0;
      const travel = section.offsetHeight - stage.offsetHeight;
      const value = Math.min(1, Math.max(0, (stickyTop - section.getBoundingClientRect().top) / Math.max(1, travel)));
      progress.set(value);
      setCurrent(Math.round(value * (scenes.length - 1)));
    }
    function queue() { if (!raf) raf = requestAnimationFrame(update); }
    const resize = new ResizeObserver(queue);
    resize.observe(section); resize.observe(stage);
    window.addEventListener("scroll", queue, { passive:true });
    update();
    return () => { resize.disconnect(); window.removeEventListener("scroll", queue); cancelAnimationFrame(raf); };
  }, [progress]);

  return <section className="tour" ref={region} aria-label="Apoorv Gupta and selected engineering projects">
    <div className="instrument" ref={frame}>
      <div className="scope">
        <div className="scope-grid" />
        <Waveform progress={progress} paused={paused} />
        <div className="scope-caption"><span>{scenes[current].signal}</span>
          {!reduced && <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Resume waveform rotation" : "Pause waveform rotation"}>{paused ? "Play" : "Pause"}</button>}
        </div>
      </div>
      <nav className="channels" aria-label="Scroll chapters">
        {scenes.map((s,i) => <a key={s.id} href={"#"+s.id} aria-current={current===i?"step":undefined}><i aria-hidden="true"/>{s.label}</a>)}
      </nav>
    </div>
    <div className="panes">{scenes.map((s,i)=><article className="pane" id={s.id} key={s.id}>
      <div className="pane-copy"><p className="eyeline">{s.kicker}</p>
        {i === 0 ? <h1>{s.title[0]}<br/><em>{s.title[1]}</em></h1> : <h2>{s.title[0]}<br/><em>{s.title[1]}</em></h2>}
        <p className="pane-body">{s.body}</p>
        <Link className="action" href={s.href}>{s.cta}</Link>
      </div>
    </article>)}</div>
  </section>;
}
