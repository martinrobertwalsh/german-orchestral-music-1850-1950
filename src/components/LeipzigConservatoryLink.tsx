import {useRef} from 'react';
import {createPortal} from 'react-dom';
import {X} from 'lucide-react';

export function LeipzigConservatoryLink(){
 const dialog=useRef<HTMLDialogElement>(null);
 const src=import.meta.env.BASE_URL+'assets/leipzig-conservatory.webp';
 return <>
  <a href={src} aria-haspopup="dialog" onClick={event=>{event.preventDefault();dialog.current?.showModal();}} className="text-amber-900 underline underline-offset-4">Leipzig Conservatory</a>
  {createPortal(<dialog ref={dialog} aria-labelledby="leipzig-conservatory-photo-title" className="m-auto w-[min(90vw,52rem)] max-h-[90dvh] overflow-y-auto rounded-lg border border-[#bda77e] bg-[#FAF8F5] p-4 sm:p-5 shadow-2xl backdrop:bg-stone-950/80" onKeyDown={event=>event.stopPropagation()} onClick={event=>{if(event.target!==event.currentTarget)return;const r=event.currentTarget.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.current?.close();}}>
   <div className="flex items-center justify-between gap-4 mb-3">
    <h2 id="leipzig-conservatory-photo-title" className="font-serif text-xl text-stone-900">Leipzig Conservatory</h2>
    <button type="button" aria-label="Close Leipzig Conservatory photograph" onClick={()=>dialog.current?.close()} className="cursor-pointer text-stone-600"><X aria-hidden="true"/></button>
   </div>
   <img src={src} alt="Historic Leipzig Conservatory building" className="w-full h-auto"/>
  </dialog>,document.body)}
 </>;
}
