import {CompactRecordingPage} from './CompactRecordingPage';
import React from 'react';
import { FramedYouTubePlayer } from './FramedYouTubePlayer';
import { useYouTubeWorkPlayer } from '../utils/youtubePlayer';

export const ShortSamplePost: React.FC<{
  id: string; name: string; dates: string; work: string; videoId: string; onBack: () => void;
}> = ({ id, name, dates, work, videoId, onBack }) => {
  const player = useYouTubeWorkPlayer(videoId);
  return (
    <CompactRecordingPage><article className="w-full bg-[#FAF8F5] text-stone-900 py-10 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <button type="button" onClick={onBack} className="px-4 py-2 bg-white border border-stone-300 rounded font-serif text-sm cursor-pointer">Back to Samples Cards</button>
        <header className="text-center border-b border-stone-200 pb-6">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold">{name} ({dates})</h1>
          <h2 className="mt-4 font-serif text-2xl text-amber-950">{work}</h2>
          <p className="mt-2 font-serif italic text-stone-600">Opening — audio realisation sample</p>
        </header>
        <FramedYouTubePlayer player={player} iframeId={`${id}-sample-player`} title={`${name} — ${work}`} caption="Opening — Sample" />
        <p className="text-center"><a className="font-serif text-amber-900 underline" href={`https://www.youtube.com/shorts/${videoId}`} target="_blank" rel="noopener noreferrer">Watch the Short on YouTube</a></p>
      </div>
    </article></CompactRecordingPage>
  );
};
