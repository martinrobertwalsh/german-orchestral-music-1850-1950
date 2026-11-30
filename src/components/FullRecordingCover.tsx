import React,{useEffect,useRef,useState} from 'react';
interface CoverDetails{composerName?:string;dates?:string;portraitSrc?:string;workTitle?:string;workSubtitle?:string;}
export function FullRecordingCover({title,details}:{title:string;details?:CoverDetails}){
 const root=useRef<HTMLDivElement>(null);
 const [discovered,setDiscovered]=useState<CoverDetails>({});
 useEffect(()=>{
  const article=root.current?.closest('article');
  const heading=article?.querySelector('h1')?.textContent?.trim()||'';
  const dateMatch=heading.match(/\(?([12]\d{3}\s*[–—-]\s*[12]\d{3})\)?/);
  const name=heading.replace(/\s*\(?[12]\d{3}\s*[–—-]\s*[12]\d{3}\)?/,'').trim();
  const parts=title.split(/\s+[—–-]\s+/);
  const portrait=article?.querySelector<HTMLImageElement>('figure img');
  setDiscovered({composerName:name||parts[0],dates:dateMatch?.[1]||'',portraitSrc:portrait?.src,workTitle:parts.length>1?parts.slice(1).join(' — '):title});
 },[title]);
 const cover={...discovered,...details};
 const work=[cover.workTitle,cover.workSubtitle].filter(Boolean).join(' — ');
 const workSize=work.length>85?'3.8cqw':work.length>55?'4.5cqw':'5.8cqw';
 return <div ref={root} className="relative w-full h-full bg-[#241a14] text-[#d6b773]" style={{containerType:'inline-size'}}>
 <div className="absolute inset-[5%] border border-[#80673e]"/>
 {cover.portraitSrc&&<img src={cover.portraitSrc} alt={cover.composerName||''} className="absolute left-[11.7%] top-[20.5%] w-[25.5%] h-[59%] object-cover object-top border-[2px] border-[#80673e]"/>}
 <div className="absolute left-[39%] top-[15%] w-[55%] h-[69%] flex flex-col items-center justify-center text-center" style={{fontFamily:'Georgia,serif'}}>
 <div style={{fontSize:'5.6cqw',lineHeight:1.08}}>{cover.composerName}</div>
 {cover.dates&&<div style={{fontSize:'3.7cqw',lineHeight:1.15,marginTop:'1.4cqw'}}>{cover.dates}</div>}
 <div style={{fontSize:workSize,lineHeight:1.15,marginTop:'2.4cqw'}}>{work}</div>
 </div></div>;
}
