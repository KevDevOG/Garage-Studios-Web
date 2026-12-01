"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { container, sectionY, titleH2, caption, bodyOnDark, btnPrimary, btnOutline } from "@/components/site/styles";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // El mensaje real queda en los logs del servidor; aquí solo el identificador.
    console.error("[App] Error no controlado", error.digest ?? error.message);
  }, [error]);

  return (
    <section className={`${container} ${sectionY}`}>
      <h1 className={`${titleH2} text-hueso`}>
        Algo se ha desafinado
      </h1>
      <p className={`mt-6 max-w-md ${bodyOnDark}`}>
        Ha ocurrido un error inesperado. Puedes volver a intentarlo o escribirnos por WhatsApp si
        necesitas ayuda con tu reserva.
      </p>
      {error.digest && (
        <p className={`mt-3 ${caption} text-muted`}>Referencia: {error.digest}</p>
      )}
      <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={reset}
          className={`${btnPrimary} gap-2`}
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" /> Reintentar
        </button>
        <Link
          href="/"
          className={btnOutline}
        >
          Ir al inicio
        </Link>
      </div>
    </section>
  );
}
