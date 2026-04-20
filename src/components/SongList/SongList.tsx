"use client";

import React from 'react';
import { usePlayer } from '@/context/PlayerContext';
import { Play, Pause } from 'lucide-react';
import Image from 'next/image';

export function SongList() {
  const { songs, currentSong, isPlaying, playSong, togglePlay } = usePlayer();

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8 pb-32">
      <h2 className="text-3xl font-bold mb-6 text-white/90">Popular Tracks</h2>
      <div className="flex flex-col gap-3">
        {songs.map((song, index) => {
          const isCurrent = currentSong?.id === song.id;

          return (
            <div
              key={song.id}
              onClick={() => playSong(song)}
              className={`group flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-all duration-300
                ${isCurrent ? 'bg-white/10 ring-1 ring-white/20' : 'hover:bg-white/5'}
              `}
            >
              <div className="text-white/40 w-6 text-center font-medium select-none group-hover:hidden">
                {isCurrent ? (
                  <div className="flex items-center justify-center gap-[2px] h-4">
                    <div className="w-1 bg-violet-500 h-full animate-bounce" />
                    <div className="w-1 bg-violet-500 h-[60%] animate-bounce [animation-delay:100ms] [animation-duration:1s]" />
                    <div className="w-1 bg-violet-500 h-[80%] animate-bounce [animation-delay:200ms] [animation-duration:1s]" />
                  </div>
                ) : (
                  index + 1
                )}
              </div>
              <div className="w-6 text-center text-white/80 hidden group-hover:flex justify-center">
                {isCurrent && isPlaying ? (
                  <Pause size={18} fill="currentColor" onClick={(e) => { e.stopPropagation(); togglePlay(); }} />
                ) : (
                  <Play size={18} fill="currentColor" onClick={(e) => { e.stopPropagation(); playSong(song); }} />
                )}
              </div>

              <div className="relative w-12 h-12 rounded-md overflow-hidden shrink-0 shadow-lg shadow-black/20">
                <Image
                  src={song.coverUrl}
                  alt={song.title}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>

              <div className="flex-1">
                <h3 className={`font-semibold ${isCurrent ? 'text-violet-400' : 'text-white/90'} line-clamp-1`}>
                  {song.title}
                </h3>
                <p className="text-sm text-white/50 line-clamp-1">{song.artist}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
