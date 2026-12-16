// Regenerate with Node 24 from the repo root. Rasterise the detailed mesh
// once so the browser only has to animate a handful of signal paths.
import sharp from "sharp";
import { filament, turn } from "../src/lib/neural-topology.ts";
const n=1600;
const svg=body=>Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="'+n+'" height="'+n+'" viewBox="0 0 800 800">'+body+'</svg>');
const layers=[];
let seed=43;
const rand=()=>((seed=seed*16807%2147483647)/2147483647);
const coord=p=>p.x.toFixed(2)+','+p.y.toFixed(2);
const dot=(p,r,col,alpha)=>'<circle cx="'+p.x.toFixed(2)+'" cy="'+p.y.toFixed(2)+'" r="'+r+'" fill="'+col+'" opacity="'+alpha+'"/>';
const path=(d,color,width,o)=>'<path d="M'+d+'" fill="none" stroke="'+color+'" stroke-width="'+width+'" opacity="'+o+'"/>';
const colors=['#153774','#1a5fa3','#0f96cf','#14bcce','#46d5c9','#62fddd','#befff1'];
const palette=level=>colors[Math.max(0,Math.min(6,Math.round(level*6)))];
for(let i=0;i<120;i++){
 const t=turn*i/120;
 const depth=filament(t,0,0).z;
 let panel="";
 const rim=Array.from({length:70},(_,j)=>filament(t,j*turn/70));
 const ring=rim.map(coord).join(" ");
 panel+='<polygon points="'+ring+'" fill="#061327" opacity=".56"/>';
 panel+=path(ring+"Z",palette(.32+.14*depth),.48,.56);
 for(let j=0;j<92;j++){
   const a=turn*j/92;
   const radial=j%7===0?1.05:j%6===0?.79:1;
   const samples=Array.from({length:6},(_,k)=>filament(t+(k/5)*turn/120,a,radial));
   const p=samples[0];
   const intensity=.51+.25*Math.sin(t*3+.82)+.14*p.z+.14*Math.cos(4*a+3*t);
   const color=palette(intensity);
   const opacity=(.51+.37*Math.cos(9*a)+rand()*.1)*(.72+.23*p.light);
   panel+=path(samples.map(coord).join(" "),color,j%7===0?1.18:.78,opacity.toFixed(2));
   if(j%2===0) panel+=dot(p,(rand()*.82+.33).toFixed(2),palette(intensity+.29),.76);
   if(j%6===0 && i%3===0)panel+=path(coord(p)+" "+coord(filament(t+turn/120,a+turn*6/92)),color,.6,.52);
   if(j%7===0 && i%9===0)panel+=dot(p,1.9,"#dbffff",.94);
 }
 layers.push({depth,panel});
}
let dust="";
for(let i=0;i<2300;i++){
 const p=filament(rand()*turn,rand()*turn,1+Math.pow(rand(),1.8)*1.8);
 dust+=dot(p,(.28+1.08*rand()**3).toFixed(2),palette(rand()),(.18+rand()*.62).toFixed(2));
}
const scene=svg(dust+layers.sort((a,b)=>a.depth-b.depth).map(l=>l.panel).join(""));
const mesh=await sharp(scene).png().toBuffer();
const glow=await sharp(mesh).blur(13).png().toBuffer();
const art=await sharp(mesh).composite([{input:glow,blend:'screen'}]).webp({quality:95,alphaQuality:96}).toBuffer();
await sharp(art).toFile("public/neural-knot.webp");
await sharp(art).resize(620).flatten({background:"#07121f"}).png().toFile(".next/knot-proof.png");
