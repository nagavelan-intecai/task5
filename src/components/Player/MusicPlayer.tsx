"use client";

import React, { useState } from 'react';
import { usePlayer } from '@/context/PlayerContext';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  VolumeX, 
  Volume1 
} from 'lucide-react';
import Image from 'next/image';

const formatTime = (time: number) => {
  if (isNaN(time)) return '0:00';
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};

export function MusicPlayer() {
  const { 
    currentSong, 
    isPlaying, 
    togglePlay, 
    playNext, 
    playPrevious, 
    currentTime, 
    duration, 
    seek, 
    volume, 
    setVolume, 
    isMuted, 
    toggleMute 
  } = usePlayer();

  const [isSeeking, setIsSeeking] = useState(false);
  const [seekValue, setSeekValue] = useState(0);

  if (!currentSong) return null;

  const handleSeekChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSeekValue(Number(e.target.value));
  };

  const VolumeIcon = isMuted || volume === 0 
    ? VolumeX 
    : volume < 0.5 ? Volume1 : Volume2;

  const progressPercent = isSeeking 
    ? (seekValue / duration) * 100 
    : (currentTime / duration) * 100 || 0;

  return (
    <div className="fixed bottom-0 left-0 right-0 h-24 bg-black/60 backdrop-blur-xl border-t border-white/10 px-4 md:px-6 z-50">
      <div className="flex items-center justify-between h-full max-w-7xl mx-auto gap-4">
        
        {/* Track Info */}
        <div className="flex items-center gap-4 w-[30%] min-w-[200px]">
          <div className="relative w-14 h-14 rounded-md overflow-hidden shrink-0 shadow-lg shadow-black/40 bg-zinc-800">
            <Image
              src={currentSong.coverUrl}
              alt={currentSong.title}
              fill
              sizes="56px"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col truncate overflow-hidden">
            <h4 className="text-white/90 font-medium text-sm truncate hover:underline cursor-pointer">
              {currentSong.title}
            </h4>
            <span className="text-white/50 text-xs truncate hover:underline cursor-pointer hover:text-white/80">
              {currentSong.artist}
            </span>
          </div>
        </div>

        {/* Player Controls & Progress */}
        <div className="flex flex-col items-center justify-center flex-1 max-w-2xl px-4">
          <div className="flex items-center gap-6 mb-2">
            <button 
              onClick={playPrevious}
              className="text-white/60 hover:text-white transition-colors"
            >
              <SkipBack fill="currentColor" size={20} />
            </button>
            
            <button 
              onClick={togglePlay}
              className="w-8 h-8 flex items-center justify-center bg-white text-black rounded-full hover:scale-105 transition-transform"
            >
              {isPlaying ? (
                <Pause fill="currentColor" size={16} />
              ) : (
                <Play fill="currentColor" size={16} className="ml-0.5" />
              )}
            </button>

            <button 
              onClick={playNext}
              className="text-white/60 hover:text-white transition-colors"
            >
              <SkipForward fill="currentColor" size={20} />
            </button>
          </div>

          <div className="flex items-center gap-3 w-full group">
            <span className="text-xs text-white/40 tabular-nums min-w-[40px] text-right">
              {formatTime(isSeeking ? seekValue : currentTime)}
            </span>
            
            <div className="relative flex-1 h-3 flex items-center group cursor-pointer">
              {/* Custom input range for seeking */}
              <input 
                type="range" 
                min="0" 
                max={duration || 100} 
                step="0.1"
                value={isSeeking ? seekValue : currentTime}
                onMouseDown={() => { setIsSeeking(true); setSeekValue(currentTime); }}
                onChange={handleSeekChange}
                onMouseUp={(e) => { 
                  setIsSeeking(false); 
                  seek(Number(e.currentTarget.value));
                }}
                onTouchStart={() => { setIsSeeking(true); setSeekValue(currentTime); }}
                onTouchEnd={(e) => { 
                  setIsSeeking(false); 
                  seek(Number(e.currentTarget.value));
                }}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              {/* Progress bar background */}
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-white group-hover:bg-violet-500 transition-colors"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              {/* Thumb */}
              <div 
                className="absolute h-3 w-3 bg-white rounded-full opacity-0 group-hover:opacity-100 shadow -ml-1.5 focus:opacity-100 z-0 pointer-events-none"
                style={{ left: `${progressPercent}%` }}
              />
            </div>

            <span className="text-xs text-white/40 tabular-nums min-w-[40px]">
              {formatTime(duration)}
            </span>
          </div>
        </div>

        {/* Volume Controls */}
        <div className="flex items-center justify-end gap-3 w-[30%] min-w-[150px]">
          <button 
            onClick={toggleMute}
            className="text-white/60 hover:text-white transition-colors"
          >
            <VolumeIcon size={20} />
          </button>
          <div className="w-24 relative flex items-center group h-4">
             <input 
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={isMuted ? 0 : volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              {/* Volume bar backgrond */}
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-white group-hover:bg-violet-500 transition-colors"
                  style={{ width: `${(isMuted ? 0 : volume) * 100}%` }}
                />
              </div>
              <div 
                className="absolute h-3 w-3 bg-white rounded-full opacity-0 group-hover:opacity-100 shadow -ml-1.5 pointer-events-none"
                style={{ left: `${(isMuted ? 0 : volume) * 100}%` }}
              />
          </div>
        </div>

      </div>
    </div>
  );
}
