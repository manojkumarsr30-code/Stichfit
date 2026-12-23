"use client";

import {motion,useReducedMotion} from "framer-motion";
import {Img} from "@/components/Ui";

export default function PhilosophyPhotoReveal({src,alt,delay}:{src:string;alt:string;delay:number}){
const reducedMotion=useReducedMotion()===true;
return <motion.div initial={reducedMotion?false:{opacity:0,scale:.9}} whileInView={reducedMotion?undefined:{opacity:1,scale:1}} viewport={{once:true,amount:.2}} transition={{duration:reducedMotion?0:.65,delay:reducedMotion?0:delay,ease:[.22,1,.36,1]}}>
<div className="group relative overflow-hidden">
<Img src={src} alt={alt} fit="contain" className="[&>img]:transition-transform [&>img]:duration-500 [&>img]:ease-out motion-reduce:[&>img]:transition-none lg:motion-safe:group-hover:[&>img]:scale-[1.06]"/>
<div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine/10 to-transparent opacity-0 transition-opacity duration-500 motion-reduce:transition-none lg:motion-safe:group-hover:opacity-100"/>
</div>
</motion.div>
}
