"use client";

import { useState } from "react";
import { STUDIO_CONTACT } from "@/lib/studio-info";

const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3519.2068559041677!2d-15.45431782387618!3d28.109726607628502!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xc40957fdb7a8903%3A0x8f5d83a7d7675671!2sGarage%20Studios!5e0!3m2!1ses!2ses!4v1777767285936!5m2!1ses!2ses";

/** Mapa de Google que solo se carga al pulsar (Google instala cookies). */
export default function MapOnDemand() {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-filete bg-card-bg">
      {open ? (
        <iframe
          src={MAP_EMBED_URL}
          title="Mapa de Google con la ubicación de Garage Studios en C. Drago, Las Palmas de Gran Canaria"
          width="100%"
          height="220"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block border-0"
        />
      ) : (
        <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">El mapa no se carga hasta que lo pulsas: Google instala cookies al abrirlo.</p>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-[2px] border border-hueso px-5 font-mono text-xs font-bold uppercase tracking-[0.06em] text-hueso transition-colors hover:bg-hueso hover:text-[#050505]"
          >
            Ver mapa
          </button>
        </div>
      )}
      <a
        href={STUDIO_CONTACT.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-12 items-center justify-center border-t border-filete font-mono text-xs font-bold uppercase tracking-[0.06em] text-accent transition-colors hover:bg-accent hover:text-[#050505]"
      >
        Cómo llegar <span className="sr-only">(abre Google Maps en otra pestaña)</span>
      </a>
    </div>
  );
}
