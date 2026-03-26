import React, { useState, useRef, useEffect } from 'react';
import { Track } from '../types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '0x01',
    title: 'GLITCH_PROTOCOL',
    artist: 'SYS.ADMIN',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/glitch1/300/300'
  },
  {
    id: '0x02',
    title: 'MEM_LEAK',
    artist: 'NULL_PTR',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/glitch2/300/300'
  },
  {
    id: '0x03',
    title: 'BUFFER_OVERRUN',
    artist: 'STACK_SMASH',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/glitch3/300/300'
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const togglePlay = () => setIsPlaying(!isPlaying);

  const totalBlocks = 20;
  const filledBlocks = Math.floor((progress / 100) * totalBlocks);
  const emptyBlocks = totalBlocks - filledBlocks;
  const progressBar = `[${'█'.repeat(filledBlocks)}${'-'.repeat(emptyBlocks)}]`;

  return (
    <div className="w-full bg-black p-4 crt-border-magenta relative">
      
      <div className="flex flex-col gap-4">
        <div className="flex items-start gap-4">
          <div className="w-24 h-24 border-2 border-cyan relative overflow-hidden group">
            <img 
              src={currentTrack.cover} 
              alt={currentTrack.title}
              className="w-full h-full object-cover grayscale contrast-200 mix-blend-screen"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-magenta mix-blend-multiply opacity-50"></div>
            {isPlaying && <div className="absolute inset-0 bg-cyan mix-blend-overlay animate-pulse opacity-50 tear"></div>}
          </div>

          <div className="flex-1 overflow-hidden">
            <p className="text-cyan text-lg">TRK_ID: {currentTrack.id}</p>
            <h3 className="text-2xl text-white truncate">{currentTrack.title}</h3>
            <p className="text-magenta text-xl truncate">SIG: {currentTrack.artist}</p>
          </div>
        </div>

        <div className="text-center">
          <p className="text-cyan text-xl tracking-widest">{progressBar}</p>
          <p className="text-sm text-gray-400 mt-1">
            {isPlaying ? '> STREAMING_DATA...' : '> STREAM_INTERRUPTED'}
          </p>
        </div>

        <div className="flex justify-between items-center border-t-2 border-magenta pt-4">
          <button onClick={handlePrev} className="text-white hover:text-cyan hover:bg-white/10 px-2 py-1">
            [ &lt;&lt; ]
          </button>
          <button 
            onClick={togglePlay}
            className="text-black bg-cyan hover:bg-white px-4 py-1 text-xl font-bold"
          >
            {isPlaying ? '[ HALT ]' : '[ EXEC ]'}
          </button>
          <button onClick={handleNext} className="text-white hover:text-cyan hover:bg-white/10 px-2 py-1">
            [ &gt;&gt; ]
          </button>
        </div>
      </div>

      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />
    </div>
  );
};
