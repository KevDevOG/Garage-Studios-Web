"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { STUDIO_CONTACT } from "@/lib/studio-info";

/**
 * Barra fija de acción en móvil (< 1024 px), común a la portada y a las páginas
 * interiores. Con `heroCtaId` aparece cuando ese CTA sale de la pantalla; sin
 * él, se ve desde el principio. Siempre se oculta al llegar al pie, para no
 * tapar sus enlaces. Las páginas que la usan reservan su hueco al final del
 * contenido (clase `pb-24 lg:pb-0` o equivalente) si su último bloque es
 * interactivo.
 */
export default function MobileBookingBar({
  heroCtaId,
  hourlyPrice = null,
  label,
  href = "/reservas",
}: {
  heroCtaId?: string;
  hourlyPrice?: string | null;
  /** Texto del botón principal. Por defecto: «Reservar — desde X €/h» o «Reservar sesión». */
  label?: string;
  href?: string;
}) {
  const [heroVisible, setHeroVisible] = useState(Boolean(heroCtaId));
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const hero = heroCtaId ? document.getElementById(heroCtaId) : null;
    const footer = document.querySelector("footer");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) setHeroVisible(entry.isIntersecting);
        if (entry.target === footer) setFooterVisible(entry.isIntersecting);
      }
    });
    if (hero) observer.observe(hero);
    if (footer) observer.observe(footer);
    return () => observer.disconnect();
  }, [heroCtaId]);

  const visible = !heroVisible && !footerVisible;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-filete bg-[#050505]/95 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur-sm transition-transform duration-200 lg:hidden ${
        visible ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
      aria-hidden={!visible}
      inert={!visible}
    >
      <div className="flex gap-2">
        <Link
          href={href}
          className="flex min-h-12 flex-1 items-center justify-center rounded-[2px] bg-accent px-3 font-mono text-xs font-bold uppercase tracking-[0.04em] text-[#050505] transition-colors hover:bg-ambar-hover"
        >
          {label ?? (hourlyPrice ? `Reservar — desde ${hourlyPrice}/h` : "Reservar sesión")}
        </Link>
        <a
          href={STUDIO_CONTACT.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escribir por WhatsApp (se abre en otra pestaña)"
          className="flex min-h-12 w-12 items-center justify-center rounded-[2px] border border-hueso/70 text-hueso transition-colors hover:bg-hueso hover:text-[#050505]"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </a>
        <a
          href={STUDIO_CONTACT.phoneHref}
          aria-label={`Llamar al ${STUDIO_CONTACT.phoneDisplay}`}
          className="flex min-h-12 w-12 items-center justify-center rounded-[2px] border border-hueso/70 text-hueso transition-colors hover:bg-hueso hover:text-[#050505]"
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
