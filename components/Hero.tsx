"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, Play, Volume2, X, FileText, Users, Mail, Table2, Factory, Layers, Calculator, BookOpen, ChartColumn, Ruler } from "lucide-react";

const systems = [
  [FileText, "Quoting"], [Users, "CRM"], [Mail, "Email"], [Table2, "Spreadsheets"],
  [Factory, "Factory portals"], [Layers, "ERP"], [Calculator, "Accounting"],
  [BookOpen, "Price books"], [ChartColumn, "Commissions"], [Ruler, "Spec platforms"],
] as const;

export default function Hero() {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reel = useRef<HTMLVideoElement>(null);
  useEffect(()=>{
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => { const r = reel.current; if(!r) return; if(reduce.matches) r.pause(); else void r.play().catch(()=>{}); };
    sync(); reduce.addEventListener("change", sync);
    return () => reduce.removeEventListener("change", sync);
  },[]);
  function watch(){
    reel.current?.pause();
    dialog.current?.showModal();
    if(video.current){video.current.currentTime=0;void video.current.play().catch(()=>{});}
  }
  return (
    <section id="top" className="rf-hero">
      <div className="wrap rf-stage">
        <div className="rf-lead">
          <div className="rf-overline">For sales and operations teams at rep agencies</div>
          <h1>The builder<br/><span>behind the <br/>scenes.</span></h1>
          <p>Have an idea that would make your team’s work easier? We build it, connect it to the systems you already run, and keep it working.</p>
          <div className="rf-actions">
            <a href="#assessment" className="cta">Tell us your first “I wish” <ArrowRight aria-hidden size={19}/></a>
            <button onClick={watch}><span><Play fill="currentColor" size={15}/></span> Watch film <small>0:31</small></button>
          </div>
        </div>
        <div className="rf-object">
          <button className="rf-reel" onClick={watch} aria-label="Watch the RepFlow film with sound">
            <video ref={reel} autoPlay muted loop playsInline preload="metadata" aria-hidden="true"
              poster="/studio/repflow-explainer-poster.jpg" src="/studio/repflow-explainer.mp4" />
            <span className="rf-reel-cue"><Volume2 size={16} aria-hidden/> Play with sound</span>
          </button>
        </div>
      </div>
      <div className="rf-systems">
        <div className="wrap">
          <div className="rf-system-title">Built into the systems you already run</div>
          <div className="marquee-mask overflow-hidden">
            <div className="rf-belt">{[0,1].map(k=><div key={k} aria-hidden={k===1}>
              {systems.map(([Icon,label])=><span key={label}><Icon size={21} strokeWidth={1.55}/>{label}</span>)}
            </div>)}</div>
          </div>
        </div>
      </div>
      <dialog ref={dialog} className="rf-cinema" aria-label="RepFlow in 31 seconds"
        onClick={e=>{if(e.target===dialog.current)dialog.current?.close()}}
        onClose={()=>{video.current?.pause(); if(!matchMedia("(prefers-reduced-motion: reduce)").matches) void reel.current?.play().catch(()=>{});}}>
        <button aria-label="Close film" onClick={()=>dialog.current?.close()}><X/></button>
        <video controls playsInline preload="none" ref={video} poster="/studio/repflow-explainer-poster.jpg" src="/studio/repflow-explainer.mp4">
          <track kind="captions" src="/studio/repflow-explainer.vtt" srcLang="en" label="English" />
        </video>
      </dialog>
    </section>
  );
}
