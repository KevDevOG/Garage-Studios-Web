import Image from "next/image";
import dynamic from "next/dynamic";
import contactPhoto from "../../../public/images/G VISUALS/COBAS-7167.jpg";
import { STUDIO_CONTACT, openingHoursRows } from "@/lib/studio-info";
import MapOnDemand from "./MapOnDemand";
import { caption, dataLabel, eyebrow, titleH2 } from "@/components/site/styles";

const ContactForm = dynamic(() => import("@/components/ContactForm"));

const linkClass = "text-hueso underline underline-offset-4 hover:text-accent";

/** Contacto (id="contacto": el FAQ y otras páginas enlazan a /#contacto). */
export default function HomeContact() {
  return (
    <section id="contacto" aria-labelledby="contacto-title" className="scroll-mt-24 border-t border-filete bg-card-bg">
      <div className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:py-24">
        <p className={`${eyebrow} text-accent`}>Contacto</p>
        <h2 id="contacto-title" className={`mt-3 ${titleH2} text-hueso`}>
          Cuéntanos qué quieres grabar
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-hueso/85">
          Te respondemos en menos de 24 horas con un presupuesto de producción musical, mezcla, masterización o videoclips
          a tu medida.
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="grid gap-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,12rem)] lg:col-span-6">
            <div>
              <p className="font-display text-4xl font-extrabold text-hueso">{STUDIO_CONTACT.coordinates}</p>
              <address className="mt-2 not-italic">
                <p className="font-mono text-xs uppercase tracking-[0.06em] text-muted">
                  {STUDIO_CONTACT.street} · {STUDIO_CONTACT.city}
                </p>

                <p className={`mt-6 ${dataLabel} text-accent`}>Horario</p>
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

                <p className={`mt-6 ${dataLabel} text-accent`}>Teléfono y WhatsApp</p>
                <p className="mt-1 flex flex-wrap gap-x-4">
                  <a href={STUDIO_CONTACT.phoneHref} className={`inline-flex min-h-11 items-center ${linkClass}`}>
                    {STUDIO_CONTACT.phoneDisplay}
                  </a>
                  <a
                    href={STUDIO_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-11 items-center ${linkClass}`}
                  >
                    Escribir por WhatsApp<span className="sr-only"> (se abre en otra pestaña)</span>
                  </a>
                </p>

                <p className={`mt-4 ${dataLabel} text-accent`}>Email</p>
                <p className="mt-1">
                  <a href={`mailto:${STUDIO_CONTACT.email}`} className={`inline-flex min-h-11 items-center break-all ${linkClass}`}>
                    {STUDIO_CONTACT.email}
                  </a>
                </p>

                <p className={`mt-4 ${dataLabel} text-accent`}>Redes</p>
                <p className="mt-1 flex flex-wrap gap-x-4">
                  <a href={STUDIO_CONTACT.instagram.url} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-11 items-center ${linkClass}`}>
                    Instagram {STUDIO_CONTACT.instagram.handle}
                  </a>
                  <a href={STUDIO_CONTACT.tiktok.url} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-11 items-center ${linkClass}`}>
                    TikTok {STUDIO_CONTACT.tiktok.handle}
                  </a>
                </p>
              </address>

              <div className="mt-6">
                <MapOnDemand />
              </div>
            </div>

            <figure className="hidden sm:block">
              <div className="relative aspect-[9/16] overflow-hidden">
                <Image
                  src={contactPhoto}
                  alt="Artista con camiseta «Drago Canarias» bajo luz cian"
                  fill
                  placeholder="blur"
                  sizes="12rem"
                  className="object-cover"
                />
              </div>
              <div className="h-[3px] bg-[#22d3ee]" aria-hidden="true" />
              <figcaption className={`mt-2 ${caption} text-muted`}>
                {STUDIO_CONTACT.coordinates} · Calle Drago
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-6">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
