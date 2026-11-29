// Keep the document still while any archival popup is open, including nested dialogs.
export function initModalScrollLock() {
 let saved: {position:string;top:string;left:string;width:string;overflow:string;paddingRight:string;rootOverflow:string;scrollY:number}|null=null;
 let pending=0;
 const update=()=>{
  pending=0;
  const open=Array.from(document.querySelectorAll<HTMLElement>('[aria-modal="true"], [role="dialog"], .fixed.inset-0, dialog[open]')).some(element=>{
   const native=element.closest('dialog');
   if(native&&!native.open)return false;
   return !element.hidden&&element.getAttribute('aria-hidden')!=='true'&&element.getClientRects().length>0;
  });
  const body=document.body, root=document.documentElement;
  if(open&&!saved){
   const gap=Math.max(0,window.innerWidth-root.clientWidth);
   saved={position:body.style.position,top:body.style.top,left:body.style.left,width:body.style.width,overflow:body.style.overflow,paddingRight:body.style.paddingRight,rootOverflow:root.style.overflow,scrollY:window.scrollY};
   if(gap)body.style.paddingRight=(parseFloat(getComputedStyle(body).paddingRight)+gap)+'px';
   body.style.position='fixed';body.style.top='-'+saved.scrollY+'px';body.style.left='0';body.style.width='100%';body.style.overflow='hidden';root.style.overflow='hidden';
  }else if(!open&&saved){
   const previous=saved;saved=null;
   body.style.position=previous.position;body.style.top=previous.top;body.style.left=previous.left;body.style.width=previous.width;body.style.overflow=previous.overflow;body.style.paddingRight=previous.paddingRight;root.style.overflow=previous.rootOverflow;
   window.scrollTo({top:previous.scrollY,left:window.scrollX,behavior:'instant'});
  }
 };
 const schedule=()=>{if(!pending)pending=requestAnimationFrame(update);};
 new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','open','hidden','aria-hidden','aria-modal','role']});
 window.addEventListener('resize',schedule);
 update();
}
