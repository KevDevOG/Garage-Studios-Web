import { STUDIO_CONTACT, openingHoursCompact } from "@/lib/studio-info";
import { caption } from "@/components/site/styles";

/**
 * Franja de horario de la portada. Es estática a propósito: no dice
 * «abierto/cerrado» porque los cierres y festivos solo existen como bloqueos
 * manuales que la RPC pública mezcla con las reservas (ver DESIGN-portada.md).
 * El horario sale de STUDIO_HOURS, la misma tabla que usa el motor de reservas.
 */
export default function ScheduleStrip() {
  return (
    <div className="border-b border-filete bg-[#0a0a0a]">
      <div className={`mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-4 py-2 ${caption} text-muted sm:px-6 sm:text-xs`}>
        <p>
          <span className="text-hueso">Horario</span> · {openingHoursCompact()} · Hora de Canarias
        </p>
        <p className="hidden md:block">
          {STUDIO_CONTACT.coordinates} · C. Drago
        </p>
      </div>
    </div>
  );
}
