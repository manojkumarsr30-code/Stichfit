"use client";
import { useEffect, useRef, useState, createContext, useContext, ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
const Ctx=createContext<{open:()=>void}>({open:()=>{}});
export const useConsult=()=>useContext(Ctx);
export function ConsultProvider({children}:{children:ReactNode}){const [o,setO]=useState(false);
return <Ctx.Provider value={{open:()=>setO(true)}}>{children}{o&&<ConsultModal close={()=>setO(false)}/>}</Ctx.Provider>}
export function Img({src,alt,ratio="aspect-[4/5]",className="",fit="cover"}:{src:string;alt:string;ratio?:string;className?:string;fit?:"cover"|"contain"}){
const [bad,setBad]=useState(false);
if(bad)return null;
return <div className={`relative overflow-hidden bg-blush ${ratio} ${className}`}><img src={src} alt={alt} loading="lazy" onError={()=>{console.error(`Image failed to load: ${src}`);setBad(true)}} className={`h-full w-full object-${fit} transition duration-700 ${fit==="cover"?"hover:scale-105":""}`}/></div>}
export function Reveal({children,className=""}:{children:ReactNode;className?:string}){
return <motion.div className={className} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-60px"}} transition={{duration:.7}}>{children}</motion.div>}
export function Counter({to,label,suffix=""}:{to:number;label:string;suffix?:string}){
const r=useRef(null);const v=useInView(r,{once:true});const [n,setN]=useState(0);
useEffect(()=>{if(!v)return;let s=0;const t=setInterval(()=>{s+=Math.ceil(to/40);if(s>=to){s=to;clearInterval(t)}setN(s)},30);return()=>clearInterval(t)},[v,to]);
return <div ref={r} className="text-center"><div className="font-serif text-5xl text-wine">{n}{suffix}</div><div className="mt-1 text-sm">{label}</div></div>}
export function ConsultButton({children="Book a Consultation",outline=false}:{children?:ReactNode;outline?:boolean}){
const {open}=useConsult();return <button onClick={open} className={outline?"btn-o":"btn"}>{children}<ArrowRight size={16}/></button>}
export function PageHero({title,text,img}:{title:string;text?:string;img?:string}){
return <section className="bg-blush/60"><div className={`wrap grid items-center gap-8 py-14 md:py-20 ${img?"md:grid-cols-2":"md:grid-cols-1"}`}><div><h1 className="text-4xl md:text-6xl">{title}</h1>{text&&<p className="mt-4 max-w-md text-lg">{text}</p>}</div>{img&&<Img src={img} alt={title} ratio="aspect-[3/2]"/>}</div></section>}
export function FinalCta(){return <section className="sec bg-wine text-center"><div className="wrap"><h2 className="text-3xl text-ivory md:text-5xl">Let's design your outfit</h2><p className="mx-auto mt-3 max-w-md text-ivory/80">Tell us the occasion and we will plan the rest together.</p><div className="mt-8 flex flex-wrap justify-center gap-3"><ConsultButton/><a className="btn-o !border-ivory !text-ivory hover:!bg-ivory hover:!text-wine" href="https://wa.me/918015008045">WhatsApp us</a></div></div></section>}
function ConsultModal({close}:{close:()=>void}){
const [f,setF]=useState({name:"",phone:"",email:"",service:"",date:"",time:"",notes:""});const [e,setE]=useState<any>({});const [done,setDone]=useState(false);const [pv,setPv]=useState("");
const submit=(ev:any)=>{ev.preventDefault();const x:any={};if(!f.name.trim())x.name="Enter your name";if(!/^[6-9]\d{9}$/.test(f.phone.replace(/\s/g,"")))x.phone="Enter a 10-digit mobile number";if(f.email&&!/^\S+@\S+\.\S+$/.test(f.email))x.email="Enter a valid email";if(!f.service)x.service="Choose a service";setE(x);if(!Object.keys(x).length)setDone(true)};
const set=(k:string)=>(ev:any)=>setF({...f,[k]:ev.target.value});
return <div className="fixed inset-0 z-[100] grid place-items-center bg-charcoal/60 p-4" role="dialog" aria-modal="true"><div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-ivory p-6 md:p-8">
<div className="flex justify-between"><h2 className="text-2xl">Book a Consultation</h2><button onClick={close} aria-label="Close" className="text-2xl">×</button></div>
{done?<div className="py-8 text-center"><p className="font-serif text-2xl text-wine">Thank you, {f.name}</p><p className="mt-3 text-sm">This is a frontend demo. Nothing was sent or saved. To book, call {"80150 08045"} or message us on WhatsApp.</p><button className="btn mt-6" onClick={close}>Close</button></div>:
<form onSubmit={submit} className="mt-5 space-y-3" noValidate>
{([["name","Your name","text"],["phone","Phone number","tel"],["email","Email (optional)","email"]] as const).map(([k,l,t])=><div key={k}><input className="inp" type={t} placeholder={l} value={(f as any)[k]} onChange={set(k)}/>{e[k]&&<p className="mt-1 text-xs text-red-700">{e[k]}</p>}</div>)}
<div><select className="inp" value={f.service} onChange={set("service")}><option value="">Required service</option>{["Blouse Stitching","Bridal Wear","Aari / Maggam Work","Lehenga","Salwar / Kurti","Gowns","Concept Wear","Alterations"].map(s=><option key={s}>{s}</option>)}</select>{e.service&&<p className="mt-1 text-xs text-red-700">{e.service}</p>}</div>
<div className="grid grid-cols-2 gap-3"><input className="inp" type="date" value={f.date} onChange={set("date")}/><input className="inp" type="time" value={f.time} onChange={set("time")}/></div>
<textarea className="inp" rows={3} placeholder="Design requirements" value={f.notes} onChange={set("notes")}/>
<input type="file" accept="image/*" className="text-sm" onChange={ev=>{const fl=ev.target.files?.[0];setPv(fl?URL.createObjectURL(fl):"")}}/>{pv&&<img src={pv} alt="Reference preview" className="h-32 rounded-xl object-cover"/>}
<button className="btn w-full justify-center">Request consultation</button><p className="text-center text-xs">Demo only: no booking is submitted or stored.</p></form>}</div></div>}
