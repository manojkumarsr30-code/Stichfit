export const PHONE="80150 08045", WA="https://wa.me/918015008045", ADDRESS="Valasaravakkam, Chennai";
export const imagePath=(filename:string)=>`/Image/${encodeURIComponent(filename)}`;
export const slug=(s:string)=>s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");
export const categories=[
{id:"everyday",title:"Everyday & Professional Wear",blurb:"Comfortable, precisely fitted outfits for work and daily life.",items:["Regular Blouse Stitching","Office Blouses","Cotton Blouses","Silk Blouses","Linen Blouses","Princess Cut","High Neck","Boat Neck","V Neck","Square Neck","Sleeveless","Full Sleeve","Salwar Kameez","Churidar","Palazzo Sets","Kurtis","Kurtas","Tops","Shirts","Tunics","Skirts","Dresses"]},
{id:"bridal",title:"Bridal & Designer Wear",blurb:"Hand-finished bridal and festive pieces with traditional embroidery.",items:["Bridal Blouse Stitching","Aari Work","Maggam Work","Zardozi","Beadwork","Stonework","Thread Embroidery","Cutwork","Bridal Saree Embroidery","Lehenga Stitching","Half Saree","Anarkali","Designer Salwar","Reception Gowns","Engagement Gowns","Festive Wear"]},
{id:"concept",title:"Concept & Couture Wear",blurb:"One-of-a-kind silhouettes designed around you.",items:["Concept Gowns","Corset Blouses","Designer Jackets","Cape Outfits","Asymmetric Dresses","Fusion Saree Looks","Saree Gowns","Transformable Outfits","Custom Stage Costumes","One-of-a-kind Designs"]},
{id:"additional",title:"Additional Services",blurb:"Alterations, redesigns and personal consultation.",items:["Alterations","Resizing","Old Outfit Revival","Saree Conversion","Blouse Redesign","Sleeve Modifications","Custom Measurements","Personal Design Consultation"]}];
const serviceImages:Record<string,string>={
"regular-blouse-stitching":"images (2).jpg","office-blouses":"images (3).jpg","silk-blouses":"images (11).jpg","v-neck":"images (10).jpg","square-neck":"images (8).jpg",
"bridal-blouse-stitching":"images (15).jpg","aari-work":"royal-bridal-aari-blouse-back-view.webp","maggam-work":"images (14).jpg","thread-embroidery":"images (13).jpg","beadwork":"images (19).jpg","stonework":"images (17).jpg","bridal-saree-embroidery":"images (18).jpg",
"salwar-kameez":"image_original_zoom.jpeg","churidar":"images (23).jpg","palazzo-sets":"images (22).jpg","kurtis":"images (29).jpg","custom-measurements":"images (6).jpg"};
export const services=categories.flatMap(c=>c.items.flatMap(n=>{const key=slug(n),file=serviceImages[key];return file?[{name:n,slug:key,cat:c.id,catTitle:c.title,img:imagePath(file)}]:[]}));
type GalleryEntry={cat:string;title:string;desc:string;file:string;ratio:string;fit?:"cover"|"contain"};
const galleryEntries:GalleryEntry[]=[
{cat:"Bridal & Festive",title:"Red embroidered bridal blouse",desc:"A detailed red bridal blouse with traditional gold embellishment.",file:"images (21).jpg",ratio:"aspect-[9/10]"},
{cat:"Bridal & Festive",title:"Bridal blouse embroidery",desc:"Close-up of intricate embroidery on a red bridal blouse.",file:"WhatsApp Image 2026-12-15 at 11.49.31 AM.jpeg",ratio:"aspect-[16/9]"},
{cat:"Blouses",title:"Purple saree and blouse",desc:"A purple blouse paired with a traditional saree.",file:"images (12).jpg",ratio:"aspect-[3/4]"},
{cat:"Lehenga",title:"Grey embroidered lehenga",desc:"A full-length grey lehenga with delicate embroidery.",file:"images (4).jpg",ratio:"aspect-[16/9]"},
{cat:"Maggam Work",title:"Green saree blouse handwork",desc:"A richly embroidered blouse styled with a green saree.",file:"images (16).jpg",ratio:"aspect-[4/5]"},
{cat:"Embroidery",title:"Embroidered ivory kurta",desc:"Fine embroidery on a light-coloured kurta.",file:"images (26).jpg",ratio:"aspect-[4/5]"},
{cat:"Salwar & Kurta",title:"Purple embroidered salwar suit",desc:"A purple salwar suit with coordinated embroidery.",file:"WhatsApp Image 2026-12-15 at 11.55.29 AM.jpeg",ratio:"aspect-square"},
{cat:"Salwar & Kurta",title:"Blue floral kurta set",desc:"A white and blue floral kurta with matching trousers.",file:"images (28).jpg",ratio:"aspect-[2/3]"},
{cat:"Salwar & Kurta",title:"Burgundy and ivory salwar suit",desc:"A full-length burgundy and ivory salwar suit.",file:"shopping (1).webp",ratio:"aspect-[1/3]",fit:"contain"},
{cat:"Salwar & Kurta",title:"Ivory salwar suit with rust dupatta",desc:"An ivory outfit styled with a rust-coloured dupatta.",file:"shopping.webp",ratio:"aspect-[1/2]",fit:"contain"},
{cat:"Everyday & Office",title:"Tailored office blouse and skirt",desc:"A refined blouse and skirt combination for work.",file:"32_7_2501aed1-b82c-47cf-b772-b2bc66a44f6c.avif",ratio:"aspect-[3/4]"},
{cat:"Concept Wear",title:"Beige tailored co-ord",desc:"A modern tailored two-piece outfit.",file:"images (25).jpg",ratio:"aspect-[4/5]"},
{cat:"Concept Wear",title:"Printed skirt ensemble",desc:"A contemporary outfit with a statement printed skirt.",file:"images (27).jpg",ratio:"aspect-[3/4]"}];
export const galleryCats=[...new Set(galleryEntries.map(entry=>entry.cat))];
export const gallery=galleryEntries.map((entry,i)=>({id:`design-${i+1}`,cat:entry.cat,title:entry.title,desc:entry.desc,src:imagePath(entry.file),ratio:entry.ratio,fit:entry.fit??"contain"}));
