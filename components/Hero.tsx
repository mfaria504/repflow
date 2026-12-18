"use client";

import StudioModel from "@/components/StudioModel";
import { useRef } from "react";
import { ArrowRight, Play, X, FileText, Users, Mail, Table2, Factory, Layers, Calculator, BookOpen, ChartColumn, Ruler } from "lucide-react";

const systems = [
  [FileText, "Quoting"], [Users, "CRM"], [Mail, "Email"], [Table2, "Spreadsheets"],
  [Factory, "Factory portals"], [Layers, "ERP"], [Calculator, "Accounting"],
  [BookOpen, "Price books"], [ChartColumn, "Commissions"], [Ruler, "Spec platforms"],
] as const;

function Traces() {
  const routes = [
    "M-130 262 H-8 Q6 262 18 250 L80 188 Q92 176 110 176 H310",
    "M-120 302 H32 Q49 302 60 291 L108 243 Q120 231 137 231 H300",
    "M-100 458 H37 Q52 458 64 470 L125 531 Q137 543 151 543 H355",
    "M470 114 H619 Q637 114 651 100 L728 23 Q741 10 758 10 H890",
    "M433 485 H601 Q617 485 629 497 L729 597 Q742 610 758 610 H920",
    "M512 392 H645 Q661 392 673 380 L743 310 Q755 298 771 298 H923",
    "M512 429 H710 Q728 429 741 416 L792 365 Q805 352 822 352 H920",
    "M326 615 H457 Q474 615 486 627 L572 713 H820",
  ];
  return <svg className="rf-traces" viewBox="0 0 700 700" fill="none">
    {routes.map((d,i)=><g key={d}>
      <path d={d} stroke="#8984ff" strokeOpacity=".24" strokeWidth="1.15"/>
      <path d={d} className="rf-pulse" stroke="url(#signal)" pathLength={100} style={{animationDelay:-1.43*i+"s"}}/>
    </g>)}
    <defs><linearGradient id="signal"><stop stopColor="#514fff"/><stop offset="1" stopColor="#c0c0ff"/></linearGradient></defs>
    {[[80,188],[32,302],[125,531],[651,100],[629,497],[673,380],[710,429],[486,627]].map(([x,y])=><circle key={x} cx={x} cy={y} r="4" fill="#969aff" stroke="#34318f" strokeWidth="2"/>)}
  </svg>
}

export default function Hero() {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  function watch(){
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
        <div className="rf-object" aria-hidden="true">
          <Traces/>
          <StudioModel name="hero" />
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
        onClose={()=>video.current?.pause()}>
        <button aria-label="Close film" onClick={()=>dialog.current?.close()}><X/></button>
        <video controls playsInline preload="none" ref={video} src="/studio/repflow-explainer.mp4">
          <track kind="captions" src="/studio/repflow-explainer.vtt" srcLang="en" label="English" />
        </video>
      </dialog>
    </section>
  );
}
