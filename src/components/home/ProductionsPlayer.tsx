"use client";

import { useState } from "react";
import { SPOTIFY_ENTRIES } from "./productions-data";

/**
 * Lista de producciones + un único reproductor de Spotify.
 * El iframe no se monta hasta que la persona lo pide (Spotify instala cookies
 * y cada reproductor pesa): antes había 6 iframes cargándose a la vez.
 */
export default function ProductionsPlayer() {
  const [selected, setSelected] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const entry = SPOTIFY_ENTRIES[selected];

  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,4fr)_minmax(0,5fr)] md:gap-8">
      <ul className="border-t border-filete" aria-label="Producciones">
        {SPOTIFY_ENTRIES.map((item, index) => {
          const active = index === selected;
          return (
            <li key={item.id} className="flex items-stretch border-b border-filete">
              <button
                type="button"
                onClick={() => setSelected(index)}
                aria-pressed={active}
                className={`flex min-h-12 flex-1 items-center gap-4 border-l-[3px] px-3 py-2 text-left transition-colors duration-150 ${
                  active
                    ? "border-accent bg-card-bg text-hueso"
                    : "border-transparent text-hueso/85 hover:bg-card-bg/60 hover:text-hueso"
                }`}
              >
                <span className="font-mono text-xs text-muted">{String(index).padStart(2, "0")}</span>
                <span className="font-semibold">{item.label}</span>
              </button>
              <a
                href={item.spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center px-3 font-mono text-[11px] uppercase tracking-[0.06em] text-muted transition-colors hover:text-accent"
                aria-label={`Abrir ${item.label} en Spotify (se abre en otra pestaña)`}
              >
                Spotify
              </a>
            </li>
          );
        })}
      </ul>

      <div className="min-h-[352px] border border-filete bg-card-bg">
        {loaded ? (
          <iframe
            key={entry.id}
            src={entry.embedUrl}
            title={`Reproductor de Spotify: ${entry.label}`}
            width="100%"
            height="352"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="block border-0"
          />
        ) : (
          <div className="flex h-[352px] flex-col items-center justify-center gap-4 p-6 text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">Reproductor</p>
            <p className="font-display text-2xl font-extrabold uppercase leading-tight text-hueso">{entry.label}</p>
            <button
              type="button"
              onClick={() => setLoaded(true)}
              className="inline-flex min-h-12 items-center rounded-[2px] bg-accent px-5 font-mono text-xs font-bold uppercase tracking-[0.06em] text-[#050505] transition-colors hover:bg-ambar-hover"
            >
              Cargar reproductor de Spotify
            </button>
            <p className="max-w-xs text-xs text-muted">
              El reproductor no se carga hasta que lo pulsas: Spotify instala cookies al abrirlo.
            </p>
            <a
              href={entry.spotifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center font-mono text-xs uppercase tracking-[0.06em] text-accent underline-offset-4 hover:underline"
            >
              Abrir en Spotify <span className="sr-only">(se abre en otra pestaña)</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
