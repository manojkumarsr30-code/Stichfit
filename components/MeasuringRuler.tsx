"use client";

import {motion,useReducedMotion} from "framer-motion";

const tickVariants={
hidden:{opacity:0},
visible:(index:number)=>({opacity:1,transition:{duration:.32,delay:index*.012,ease:"easeOut"}})
};
const labels=["0","10","20","30","40 cm"];

function Indicator(){return <><path d="M-5 58 L0 65 L5 58" fill="#e8bec1"/><circle cx="0" cy="68" r="3.5" fill="#e8bec1" stroke="#fff4ee" strokeWidth="1.5"/></>}

export default function MeasuringRuler(){
const reducedMotion=useReducedMotion()===true;
return <div className="mt-7 w-full">
<div className="relative h-[76px] w-full" role="img" aria-label="Animated centimetre measuring ruler">
<div aria-hidden="true" className="absolute inset-x-0 top-0 z-10 flex justify-between px-[1%] font-sans text-[10px] tracking-wide text-ivory/80 sm:text-xs">{labels.map((label,index)=>reducedMotion?<span key={label}>{label}</span>:<motion.span key={label} initial={{opacity:0,y:3}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.5}} transition={{duration:.3,delay:index*.08}}>{label}</motion.span>)}</div>
<motion.svg initial={reducedMotion?false:"hidden"} whileInView={reducedMotion?undefined:"visible"} viewport={{once:true,amount:.5}} viewBox="0 0 1000 76" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
<line x1="10" y1="54" x2="990" y2="54" stroke="rgba(255,244,238,.5)" strokeWidth="1.5" vectorEffect="non-scaling-stroke"/>
{Array.from({length:41},(_,index)=>{const x=10+index*24.5;const y=index%10===0?19:index%5===0?29:41;return reducedMotion?<line key={index} x1={x} y1={y} x2={x} y2="54" stroke={index%10===0?"#e8bec1":"rgba(255,244,238,.75)"} strokeWidth={index%10===0?2:1.2} vectorEffect="non-scaling-stroke"/>:<motion.line key={index} custom={index} variants={tickVariants} x1={x} y1={y} x2={x} y2="54" stroke={index%10===0?"#e8bec1":"rgba(255,244,238,.75)"} strokeWidth={index%10===0?2:1.2} vectorEffect="non-scaling-stroke"/>})}
{reducedMotion?<g transform="translate(10 0)"><Indicator/></g>:<motion.g initial={{x:10,opacity:0}} whileInView={{x:990,opacity:1}} viewport={{once:true,amount:.5}} transition={{duration:1.5,delay:.38,ease:[.22,1,.36,1]}}><Indicator/></motion.g>}
</motion.svg>
</div>
</div>
}
