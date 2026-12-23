import "./globals.css";import type {Metadata} from "next";import {Cormorant_Garamond,Inter} from "next/font/google";
import Header from "@/components/Header";import Footer from "@/components/Footer";import {ConsultProvider} from "@/components/Ui";import {imagePath} from "@/lib/data";
const serif=Cormorant_Garamond({subsets:["latin"],weight:["400","500","600"],variable:"--f-serif"});
const sans=Inter({subsets:["latin"],variable:"--f-sans"});
export const metadata:Metadata={title:"STICH FIT | Women's Boutique & Custom Tailoring, Chennai",description:"Custom women's tailoring in Valasaravakkam, Chennai.",icons:{icon:imagePath("Luxury Burgundy Stitch Fashion Logo.png"),apple:imagePath("Luxury Burgundy Stitch Fashion Logo.png")}};
export default function R({children}:{children:React.ReactNode}){return <html lang="en" className={`${serif.variable} ${sans.variable}`}><body><ConsultProvider><Header/><main>{children}</main><Footer/></ConsultProvider></body></html>}
