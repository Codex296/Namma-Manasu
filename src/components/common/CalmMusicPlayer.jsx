import React, { useState } from 'react';
import { Music, ChevronDown, ChevronUp, X } from 'lucide-react';

const SPOTIFY_PLAYLIST_EMBED_URL =
  'https://open.spotify.com/embed/playlist/37i9dQZF1DX4sWSpwq3LiO?utm_source=generator&theme=0';

export default function CalmMusicPlayer() {
  const [isOpen, setIsOpen] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);

  if (!isOpen) {
    return (
      <div className="fixed bottom-4 left-4 z-30">
        <button
          onClick={() => {
            setIsOpen(true);
            setIsMinimized(false);
          }}
          className="px-3.5 py-2 rounded-full bg-pure/90 backdrop-blur-md border border-lavender-lilac/70 shadow-calm-sm text-xs font-semibold text-slate-deep flex items-center space-x-2 hover:bg-lavender-mist transition-calm"
        >
          <Music className="w-3.5 h-3.5 text-lavender-periwinkle" />
          <span>Calm Playlist</span>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 left-4 z-30 w-[calc(100vw-2rem)] max-w-[320px] rounded-2xl bg-pure/95 backdrop-blur-md border border-lavender-lilac/80 shadow-calm-md overflow-hidden">
      {/* Compact Header */}
      <div className="px-3 py-2 bg-lavender-mist/60 border-b border-lavender-lilac/50 flex items-center justify-between text-xs text-slate-deep">
        <div className="flex items-center space-x-1.5 font-semibold">
          <Music className="w-3.5 h-3.5 text-lavender-periwinkle" />
          <span>Peaceful Piano (Spotify)</span>
        </div>
        <div className="flex items-center space-x-1">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            aria-label={isMinimized ? 'Expand Spotify player' : 'Minimize Spotify player'}
            className="p-1 rounded-md hover:bg-pure text-slate-soft"
          >
            {isMinimized ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={() => setIsOpen(false)}
            aria-label="Hide Spotify player"
            className="p-1 rounded-md hover:bg-pure text-slate-soft"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Official Spotify Playlist Embed (persistent across navigation) */}
      <div className={isMinimized ? 'hidden' : 'block'}>
        <iframe
          title="NAMMA MANASU Peaceful Piano Spotify Playlist"
          src={SPOTIFY_PLAYLIST_EMBED_URL}
          width="100%"
          height="152"
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          className="block"
        />
      </div>
    </div>
  );
}
