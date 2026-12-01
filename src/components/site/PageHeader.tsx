import type { ReactNode } from "react";
import { container, eyebrow as eyebrowClass, titleH1, bodyOnDark } from "./styles";

/**
 * Cabecera de las páginas interiores: antetítulo mono, h1 condensado, entrada
 * y acciones. Mismo lenguaje que las secciones de la portada.
 */
export default function PageHeader({
  eyebrow,
  title,
  intro,
  actions,
  titleId,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  actions?: ReactNode;
  titleId?: string;
}) {
  return (
    <div className="border-b border-filete bg-[#050505]">
      <div className={`${container} pt-12 pb-12 lg:pt-20 lg:pb-16`}>
        <p className={`${eyebrowClass} text-accent`}>{eyebrow}</p>
        <h1 id={titleId} className={`mt-3 ${titleH1} text-hueso`}>
          {title}
        </h1>
        {intro && <div className={`mt-5 max-w-2xl sm:text-lg ${bodyOnDark}`}>{intro}</div>}
        {actions && <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">{actions}</div>}
      </div>
    </div>
  );
}
