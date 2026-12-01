import Link from "next/link";
import Image from "next/image";
import { STUDIO_CONTACT, openingHoursRows } from "@/lib/studio-info";
import { caption, container, dataLabel, eyebrow } from "@/components/site/styles";

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Servicios" },
  { href: "/galeria", label: "El Estudio" },
  { href: "/visuals", label: "Garage Visuals" },
  { href: "/contacto", label: "Contacto" },
  { href: "/reservas", label: "Reservar" },
];

const linkClass = "inline-flex min-h-11 items-center text-hueso transition-colors hover:text-accent";

export default function Footer() {
  return (
    <footer className="border-t border-filete bg-card-bg">
      <div className={`${container} grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-4`}>
        {/* Marca */}
        <div>
          <Link href="/" className="mb-4 inline-block">
            <Image
              src="/images/logo-sin-fondo.png"
              alt="Garage Studios Logo"
              width={1024}
              height={731}
              sizes="80px"
              className="h-14 w-auto object-contain"
            />
          </Link>
          <p className={`${eyebrow} text-accent`}>
            &ldquo;Music = Life&rdquo;
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Grabación y producción musical profesional. Urbano, trap, rap, reggaeton, bachata, salsa, drill y R&B.
          </p>
        </div>

        {/* Links rápidos */}
        <div>
          <h2 className={`${dataLabel} text-accent`}>Navegación</h2>
          <nav aria-label="Pie de página" className="mt-2">
            <ul className="text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Contacto */}
        <div>
          <h2 className={`${dataLabel} text-accent`}>Contacto</h2>
          <address className="mt-2 not-italic">
            <ul className="text-sm">
              <li>
                <a
                  href={STUDIO_CONTACT.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  C. Drago, 35010 Las Palmas de Gran Canaria
                </a>
              </li>
              <li>
                <a href={STUDIO_CONTACT.phoneHref} className={linkClass}>
                  {STUDIO_CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={STUDIO_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  WhatsApp<span className="sr-only"> (se abre en otra pestaña)</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${STUDIO_CONTACT.email}`} className={`${linkClass} break-all`}>
                  {STUDIO_CONTACT.email}
                </a>
              </li>
            </ul>
          </address>
          <div className="mt-2 flex flex-wrap gap-x-4 text-sm">
            <a href={STUDIO_CONTACT.instagram.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
              Instagram
            </a>
            <a href={STUDIO_CONTACT.tiktok.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
              TikTok
            </a>
          </div>
        </div>

        {/* Horario */}
        <div>
          <h2 className={`${dataLabel} text-accent`}>Horario</h2>
          <table className="mt-2 w-full font-mono text-sm text-hueso">
            <caption className="sr-only">Horario del estudio (hora de Canarias)</caption>
            <tbody>
              {openingHoursRows().map((row) => (
                <tr key={row.label} className="border-b border-filete">
                  <th scope="row" className="py-2 pr-4 text-left font-normal">{row.label}</th>
                  <td className="py-2 text-right">
                    {row.open}–{row.close}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Copyright y Legal */}
      <div className="border-t border-filete py-6 text-muted">
        <div className={`${container} flex flex-col items-center justify-between gap-4 md:flex-row`}>
          {/* Copyright (Left on desktop) */}
          <div className={`${caption} text-center md:text-left`}>
            <span>© {new Date().getFullYear()} Garage Studios. Todos los derechos reservados.</span>
          </div>

          {/* Legal Links (Center on desktop) */}
          <nav aria-label="Legal" className={`${caption} flex flex-wrap items-center justify-center gap-x-6`}>
            <Link href="/aviso-legal" className="inline-flex min-h-11 items-center transition-colors hover:text-accent">Aviso Legal</Link>
            <Link href="/privacidad" className="inline-flex min-h-11 items-center transition-colors hover:text-accent">Política de Privacidad</Link>
            <Link href="/cookies" className="inline-flex min-h-11 items-center transition-colors hover:text-accent">Política de Cookies</Link>
          </nav>

          {/* Credit Link (Right on desktop) */}
          <div className={`${caption} text-center md:text-right`}>
            Web desarrollada por{" "}
            <a
              href="https://iamkevdev.es"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-hueso underline underline-offset-4 transition-colors hover:text-accent"
            >
              Kev Dev
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
