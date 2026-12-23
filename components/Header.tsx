"use client";
import Link from "next/link";import {useState} from "react";import {Menu,X,MessageCircle,ChevronDown} from "lucide-react";
import Image from "next/image";
import {categories,WA} from "@/lib/data";import {ConsultButton} from "./Ui";
const nav=[["Home","/"],["About Us","/about"],["Gallery","/gallery"]];
const announcementText="STICH FIT · Women's Custom Tailoring · Perfect Fit, Beautiful Craftsmanship · Custom Blouse Stitching · Aari Work & Embroidery · Valasaravakkam, Chennai · Call 80150 08045";
export default function Header(){const [m,setM]=useState(false);
const L=({h,l}:{h:string;l:string})=><Link href={h} onClick={()=>setM(false)} className="group relative py-1">{l}<span className="absolute -bottom-0.5 left-0 h-px w-0 bg-wine transition-all group-hover:w-full"/></Link>;
return <><div className="announcement-bar bg-wine py-2 text-xs leading-4 text-ivory"><p className="sr-only">{announcementText}</p><div className="announcement-viewport" aria-hidden="true"><div className="announcement-track">{[0,1].map(copy=><div key={copy} className={`announcement-sequence ${copy===1?"announcement-sequence--duplicate":""}`}>{Array.from({length:4},(_,index)=><span key={index} className="announcement-item">{announcementText}</span>)}</div>)}</div></div></div>
<header className="sticky top-0 z-50 border-b border-wine/10 bg-ivory/95 backdrop-blur"><div className="flex w-full items-center justify-between px-5 py-4 md:px-8">
<Link href="/" className="flex items-center gap-2" aria-label="STICH FIT home"><Image src="/Image/Luxury Burgundy Stitch Fashion Logo.png" alt="" width={120} height={120} priority className="h-14 w-auto object-contain"/><span className="font-serif text-xl font-semibold tracking-[0.12em] text-wine sm:text-2xl">STICH FIT</span></Link>
<nav className="hidden items-center gap-7 text-sm lg:flex"><L h="/" l="Home"/><L h="/about" l="About Us"/>
<div className="group relative"><Link href="/services" className="flex items-center gap-1 py-1">Services<ChevronDown size={14}/></Link><div className="invisible absolute left-0 top-full w-64 rounded-2xl border border-wine/10 bg-ivory p-3 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100">{categories.map(c=><Link key={c.id} href={`/services#${c.id}`} className="block rounded-lg px-3 py-2 hover:bg-blush">{c.title}</Link>)}</div></div>
{nav.slice(2).map(([l,h])=><L key={h} h={h} l={l}/>)}
<L h="/contact" l="Contact Us"/>
<a href={WA} aria-label="WhatsApp" className="text-wine"><MessageCircle size={20}/></a><ConsultButton>Book Consultation</ConsultButton></nav>
<button className="lg:hidden" aria-label="Menu" onClick={()=>setM(!m)}>{m?<X/>:<Menu/>}</button></div>
{m&&<div className="wrap flex flex-col gap-4 pb-6 lg:hidden">{nav.map(([l,h])=><L key={h} h={h} l={l}/>)}<L h="/services" l="Services"/><L h="/contact" l="Contact Us"/><ConsultButton>Book Consultation</ConsultButton></div>}</header></>}
