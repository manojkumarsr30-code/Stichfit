import Link from "next/link";import {notFound} from "next/navigation";import {PageHero,FinalCta,ConsultButton} from "@/components/Ui";import {services} from "@/lib/data";
export const generateStaticParams=()=>services.map(s=>({slug:s.slug}));
export default function P({params}:{params:{slug:string}}){const s=services.find(x=>x.slug===params.slug);if(!s)notFound();
const rel=services.filter(x=>x.cat===s.cat&&x.slug!==s.slug).slice(0,4);
return <><PageHero title={s.name} text={`${s.name} at STICH FIT, part of ${s.catTitle}.`}/>
<div className="wrap space-y-14 py-16"><div className="max-w-2xl"><h2 className="text-3xl">About this service</h2><p className="mt-3">Add a detailed description of {s.name.toLowerCase()}: styles offered, fabrics, and typical timeline confirmed at consultation.</p></div>
<div><h2 className="text-3xl">Stitching process</h2><ol className="mt-4 list-decimal space-y-2 pl-5"><li>Consultation and design choice</li><li>Measurements</li><li>Cutting and stitching</li><li>Fitting and finishing</li><li>Delivery</li></ol></div>
{rel.length>0&&<div><h2 className="text-3xl">Related services</h2><div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">{rel.map(r=><Link key={r.slug} href={`/services/${r.slug}`} className="rounded-2xl border border-wine/15 p-4 font-serif text-wine transition hover:bg-blush">{r.name}</Link>)}</div></div>}<ConsultButton>Book a Consultation</ConsultButton></div><FinalCta/></>}
