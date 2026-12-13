import React, { useState } from 'react';
import { Music, ExternalLink } from 'lucide-react';

const SPOTIFY_PLAYLISTS = [
  {
    id: '7CtuGdYF2CBuK491VG1cPT',
    title: "Avatar's Love — Peaceful Remakes",
    subtitle: 'Soft, nostalgic melodies inspired by the Avatar universe',
  },
  {
    id: '7s7fQy8PgSgJdKQjmvgA0J',
    title: 'Avatar Lofi — Calm Study Beats',
    subtitle: 'Gentle lo-fi rhythms for quiet focus and unwinding',
  },
  {
    id: '09Q7kWmWyks2u3ZSrifJWW',
    title: 'ATLA & Korra Inspired Soundscapes',
    subtitle: 'Atmospheric instrumental tracks for reflection',
  },
];

export default function SpotifyCalmPlayer() {
  const [selected, setSelected] = useState(SPOTIFY_PLAYLISTS[0]);

  return (
    <section className="bg-pure/85 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-lavender-lilac/70 shadow-calm-sm space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 text-xs font-semibold text-lavender-periwinkle">
            <Music className="w-4 h-4" />
            <span>Calming Music · Spotify</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-display font-semibold text-slate-deep">
            Peaceful Avatar-Inspired Soundtracks
          </h2>
          <p className="text-xs sm:text-sm text-slate-soft">
            Listen while you journal, breathe, or study.
          </p>
        </div>
        <a
          href={`https://open.spotify.com/playlist/${selected.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-1.5 text-xs font-semibold text-lavender-deep hover:text-slate-deep transition-calm self-start sm:self-auto"
        >
          <span>Open in Spotify</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Playlist Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {SPOTIFY_PLAYLISTS.map((pl) => {
          const isActive = selected.id === pl.id;
          return (
            <button
              key={pl.id}
              onClick={() => setSelected(pl)}
              className={`p-3.5 rounded-2xl text-left border transition-calm ${
                isActive
                  ? 'bg-lavender-mist border-lavender-periwinkle shadow-calm-sm'
                  : 'bg-cloud/70 border-lavender-lilac/50 hover:bg-pure'
              }`}
            >
              <p className="font-semibold text-xs sm:text-sm text-slate-deep">{pl.title}</p>
              <p className="text-[11px] text-slate-soft mt-0.5 line-clamp-2">{pl.subtitle}</p>
            </button>
          );
        })}
      </div>

      {/* Official Spotify Embed */}
      <div className="rounded-2xl overflow-hidden border border-lavender-lilac/50 bg-cloud">
        <iframe
          title={selected.title}
          src={`https://open.spotify.com/embed/playlist/${selected.id}?utm_source=generator&theme=0`}
          width="100%"
          height="352"
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        />
      </div>
    </section>
  );
}
