import React from 'react';
import {germanWorkBackground} from '../data/germanWorkBackground';

export function GermanWorkNotes({workId}:{workId:string}){
  const work=germanWorkBackground[workId];
  if(!work)return null;
  return <div className="space-y-4 font-serif text-lg leading-relaxed text-left">
    <p>{work.background}</p>
    {work.listening&&<>
      <h3 className="font-bold">What to listen for</h3>
      <p>{work.listening}</p>
    </>}
    {work.reception&&<>
      <h3 className="font-bold">{work.reception.heading??'Contemporary reception'}</h3>
      <p>{work.reception.text}</p>
    </>}
    {!!work.sources.length&&<ul aria-label="Sources" className="space-y-1 text-base">
      {work.sources.map(source=><li key={source.href}>{source.label}</li>)}
    </ul>}
  </div>;
}
