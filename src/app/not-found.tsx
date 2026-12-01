import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { container, sectionY, eyebrow, titleH1, bodyOnDark, btnPrimary, btnOutline } from "@/components/site/styles";

export const metadata: Metadata = {
  title: "Página no encontrada | Garage Studios",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className={`${container} ${sectionY}`}>
      <p className={`${eyebrow} text-accent`}>Error 404</p>
      <h1 className={`mt-3 ${titleH1} text-hueso`}>
        Esta pista no existe
      </h1>
      <p className={`mt-6 max-w-md sm:text-lg ${bodyOnDark}`}>
        La página que buscas se ha movido o nunca estuvo aquí. Vuelve al inicio o reserva tu
        próxima sesión en el estudio.
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Link href="/" className={`${btnPrimary} gap-2`}>
          Volver al inicio <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          href="/reservas"
          className={btnOutline}
        >
          Reservar sesión
        </Link>
      </div>
    </section>
  );
}
