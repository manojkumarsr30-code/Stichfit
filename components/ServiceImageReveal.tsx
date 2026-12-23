"use client";

import {ReactNode} from "react";
import {motion} from "framer-motion";

export default function ServiceImageReveal({children,delay=0,title}:{children:ReactNode;delay?:number;title:string}){
return <div className="w-full">
<motion.div className="relative overflow-hidden motion-reduce:!transform-none motion-reduce:!opacity-100" initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.65,delay,ease:[.22,1,.36,1]}}>
{children}
<motion.div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-20 w-full bg-wine md:w-1/2 motion-reduce:hidden" initial={{x:0}} whileInView={{x:"-101%"}} viewport={{once:true,amount:.15}} transition={{duration:.8,delay,ease:[.76,0,.24,1]}}/>
<motion.div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-1/2 bg-wine md:block motion-reduce:hidden" initial={{x:0}} whileInView={{x:"101%"}} viewport={{once:true,amount:.15}} transition={{duration:.8,delay,ease:[.76,0,.24,1]}}/>
</motion.div>
<motion.p className="mt-2 font-serif text-lg text-wine motion-reduce:!transform-none motion-reduce:!opacity-100" initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.5,delay:delay+.35,ease:[.22,1,.36,1]}}>{title}</motion.p>
</div>
}

export function ServiceSectionReveal({title,description}:{title:string;description:string}){
return <>
<motion.h2 className="text-3xl md:text-4xl motion-reduce:!transform-none motion-reduce:!opacity-100" initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.55,ease:[.22,1,.36,1]}}>{title}</motion.h2>
<motion.p className="mt-2 motion-reduce:!transform-none motion-reduce:!opacity-100" initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.5,delay:.12,ease:[.22,1,.36,1]}}>{description}</motion.p>
</>
}
