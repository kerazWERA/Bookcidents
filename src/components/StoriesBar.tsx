import React from 'react';
import type { Reader } from '../types';

interface StoriesBarProps {
  readers: Reader[];
  onOpenStory: (reader: Reader) => void;
}

export const StoriesBar: React.FC<StoriesBarProps> = ({ readers, onOpenStory }) => {
  return (
    <div className="mb-8 border-b border-[#E4DDD2] pb-6">
      <div className="flex items-center justify-between mb-3.5">
        <p className="text-[11px] uppercase tracking-[0.16em] text-[#8A8177]">
          Currently Reading · Reader Notes
        </p>
        <p className="text-[11px] text-[#8A8177]">Tap a reader</p>
      </div>
      <div className="flex gap-5 overflow-x-auto no-scrollbar pb-1">
        {readers.map((reader, idx) => (
          <button
            key={reader.id}
            type="button"
            onClick={() => onOpenStory(reader)}
            className="flex flex-col items-center gap-2 shrink-0 group cursor-pointer focus:outline-none"
          >
            <div
              className="rounded-full p-[2.5px] transition-transform duration-200 group-hover:scale-105"
              style={{
                background:
                  idx % 2 === 0
                    ? 'linear-gradient(135deg, #2C4C3B 0%, #8C6A32 100%)'
                    : 'linear-gradient(135deg, #9E4A36 0%, #C8B088 100%)',
              }}
            >
              <div
                className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#FAF8F5] font-serif text-[17px] font-medium text-[#FAF8F5]"
                style={{ backgroundColor: reader.tone }}
              >
                {reader.initials}
              </div>
            </div>
            <div className="text-center max-w-[76px]">
              <p className="text-[11px] font-medium text-[#1C1917] truncate">
                {reader.id === 'r-me' ? 'Your Note' : reader.name.split(' ')[0]}
              </p>
              <p className="text-[10px] text-[#8A8177] truncate">
                {reader.currentlyReading ?? 'Between books'}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
