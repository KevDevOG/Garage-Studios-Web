# DESIGN.md — Garage Studios · Rediseño de la portada (v2)

## Decisiones de implementación (1-dic-2026, aprobadas por el propietario)

Prevalecen sobre el resto del documento donde lo contradigan:

- **WhatsApp se publica**: es el mismo teléfono de la web (`https://wa.me/34661652638`). Aparece en el FAQ («¿Cómo puedo reservar…?»), en el contacto, en la línea de datos del hero y en la barra fija de móvil. Fuente única: `STUDIO_CONTACT` en `src/lib/studio-info.ts`.
- **Fotos de artistas recuperadas** (hay permiso): producciones (`G VISUALS/Copia de TAYLER-ROB-7142.jpg`), Garage Visuals (`G VISUALS/Bambuhorizontal-0861.jpg` y `G VISUALS/Copia de LANZAROTELA3RRR-2685.jpg`) y contacto (`G VISUALS/COBAS-7167.jpg`). El hero y «El cuarto» usan las fotos del estudio sin personas.
- **Duraciones de los packs de 2 y 3 canciones**: se muestran las de la BD (60 y 120 min), PENDIENTES DE CONFIRMAR por el propietario. No se tocó la BD; la nota está en `src/lib/home-catalog.ts` y no se muestra al público.
- **Servicios de la portada por id, no por nombre**: `HOME_SERVICE_IDS` en `src/lib/home-catalog.ts` (UUID de la tabla `servicio`; la tabla no tiene slug). Renombrar, cambiar el precio o la duración desde el panel no afecta; si un servicio se borra y se vuelve a crear, hay que actualizar su id ahí.
- **Horario**: franja estática generada desde `STUDIO_HOURS` (`src/lib/schedule.ts`); el JSON-LD también sale de ahí. Sin piloto abierto/cerrado.
- **Tipografía**: Archivo (lectura, sustituye a Inter en toda la web pública), Big Shoulders 800 (titulares de la portada) y JetBrains Mono (datos). Cargadas con `next/font/google`.
- **Componentes que quedan sin uso** (no se borran en esta rama; decisión del propietario): `Hero.tsx`, `IntroLoader.tsx`, `PlansLightningBackground.tsx`, `SpotifyShowcase.tsx` y `SpotifyProductions.tsx` (este último ya no se usaba antes). Los vídeos `logo3d.*` y `rayos.webm` siguen en `public/videos`. `ScrollReveal` y `GalleryCard` siguen en uso en otras páginas.

---

Propuesta única. Solo la portada (`/`). Repositorio leído en modo solo lectura; web en producción (garagestudios.es) revisada con Playwright a 1440 y 390 px el 1-dic-2026. El concepto «Sesión en curso» se mantiene.

## Cambios v2 respecto a v1
1. **Piloto REC retirado → franja de horario estático.** El propietario solo lo aceptaba si el horario salía de la misma fuente que las reservas y contemplaba cierres y festivos. Verificado en el código: el horario base es `STUDIO_HOURS` en `src/lib/schedule.ts` (L–V 16:00–22:00, Sáb 10:00–00:00, Dom 15:00–22:00) y lo usa `generateTimeSlots`; pero los cierres y festivos solo existen como bloqueos manuales del panel, la RPC pública `get_occupied_slots` los mezcla con las reservas sin distinguir el tipo, no hay calendario de festivos y el JSON-LD de `layout.tsx` tiene su propia copia del horario. No se cumple la condición: la franja no dice «abierto» ni «cerrado». Sin pulso.
2. **Anclas, ids y rutas que no cambian**: nueva sección con la lista y respetada en la estructura.
3. **Vídeo de rayos → guiño ligero solo CSS** en una sola sección oscura («Lo que ha salido de la sala»). Sin vídeo ni imágenes.
4. **Datos:** duraciones de la BD (2 canciones = 60 min, 3 canciones = 120 min) marcadas «pendiente de confirmar»; WhatsApp NO se publica; **todas las fotos con personas se sustituyen** por fotos sin personas; Visuals pasa a composición tipográfica con `visuals_logo.png`; el contacto no lleva foto. `alt` y pies actualizados.
5. **Contraste con herramienta:** el de v2 se mide con script WCAG sobre el DOM renderizado y Lighthouse/axe; la tabla de color es objetivo hasta tener esa medición.
6. **Pendiente depurado:** fuera Lanzarote/Las Palmas (era un error del encargo: es Las Palmas) y WhatsApp (decidido). Permisos de foto: resuelto con sustitución.

## Brief
- Tipo: web de marketing con reservas · rediseño de la portada.
- Temática / público: estudio de grabación y producción musical (urbano, trap, rap, reggaeton, bachata, salsa, drill, R&B) y producción audiovisual (Garage Visuals). Artistas locales jóvenes, llegan sobre todo desde Instagram/TikTok, en móvil.
- Sensación (3 adjetivos): oscura, cercana, nocturna.
- Acción principal: reservar sesión (`/reservas`). Secundarias: ver precios, escuchar producciones, escribir/llamar.
- Objetivo medible: clics en «Reservar» (hero, hoja de sesión, barra móvil), envíos del formulario de contacto, toques en `tel:`. Eventos: `reservar_click{origen}`, `contacto_enviado`, `llamar_click`, `spotify_cargar{artista}`.
- NO debe parecer: una web de estudio genérica (hero centrado, tarjetas iguales con glow, neón por defecto) ni una web de SaaS.
- Familia de marca: Garage Studios (oscuro + ámbar). Garage Visuals se mantiene como submarca clara (`#FAFAFA` / `#111111`, ya usada en `/visuals`).
- Ubicación: **Las Palmas de Gran Canaria, C. Drago, 35010** (código, JSON-LD y Google Maps).

## Diagnóstico de la portada actual

Medido en producción: la página mide **9.083 px a 1440** y **15.713 px a 390**; ≈18 pantallas de móvil.

Estructura actual: IntroLoader → Hero → Planes → Spotify (playlist + 5 artistas = 6 iframes de 352 px) → «¿Por qué Garage Studios?» (3 tarjetas) → «Hardware & Gear» (4 tarjetas) → «Dentro de Garage Studios» (4 fotos) → FAQ → Contacto.

Fallos concretos:
1. **Intro loader** (1,6 s, vídeo 3D de 5–9 MB, bloquea rueda y táctil): retrasa la primera impresión y contradice la regla de no usar preloaders.
2. **Hero genérico**: logo centrado + píldora de ubicación + titular centrado + dos botones redondeados sobre foto oscurecida. El logo ya está en la barra y se repite gigante; el titular compite con él.
3. **Titular ilegible**: `font-black italic tracking-tighter uppercase` pega las palabras («ESTUDIODE GRABACIÓNEN», visible en la captura a 1440). A 390 px ocupa 4 líneas.
4. **Mismo ritmo en todas las secciones**: título centrado + barra ámbar de 4 px + subtítulo + rejilla. Se repite 6 veces. Cada título lleva una palabra en ámbar.
5. **Planes**: tres tarjetas casi idénticas con el mismo icono de micrófono azul-violeta, brillos de bronce/plata/oro y sombras de color. El precio queda abajo; no se ve «desde cuánto». El servicio más barato (**Grabación por hora, 20 €**) no aparece en la portada.
6. **Spotify**: seis reproductores incrustados se cargan en bloque (peso, scroll infinito en móvil) y 5 tarjetas idénticas.
7. **«¿Por qué…?» y «Gear»**: las fotos se muestran al 20–40 % de opacidad y en gris; el equipo real queda oculto bajo un degradado. El «Gear» son 4 tarjetas con la misma foto reutilizada. Texto con «RHODE» (la marca es RØDE).
8. **Mucho texto de relleno** («sonido profesional», «nivel superior», «resultados increíbles»).
9. **Sin CTA fijo en móvil**: el botón de reservar solo está en el hero y en el menú.
10. **Informes de consola en producción**: 8 errores de consola en la carga de escritorio (no investigados; revisar en implementación).
11. Fuente: solo Inter está cargada (Outfit no se usa). Un único registro tipográfico.
12. Las fotos reales del estudio (luz LED violeta, azul, lima, magenta) no se reflejan en la paleta: la web es ámbar sobre negro, el estudio es de colores.

Lo que funciona y se mantiene: fondo negro profundo, ámbar `#F59E0B`, voz cercana, precios y botones de reserva por servicio, playlist + artistas reales, equipo real, FAQ con 8 preguntas, contacto con horario, mapa y formulario, JSON-LD, `ISR 3600`.

## Anclas y rutas que no cambian
Se respetan en la estructura de abajo. Hoy la portada no tiene ids en las secciones de contenido, así que el rediseño no rompe ningún ancla.
- `id="contacto"` en la sección de contacto (el FAQ enlaza a `#contacto`; también `/#contacto` del SEO).
- `main id="contenido"` y el enlace «Saltar al contenido».
- `id="hero-title"` en el `h1`.
- `/galeria`: el menú «El Estudio» enlaza ahí y «El cuarto» lleva su enlace «Ver galería completa» → `/galeria`. «El cuarto» reúne equipo y galería en la portada, pero **no crea ni elimina rutas**.
- `/servicios` («Ver todos los servicios»), `/reservas` y `/reservas?servicio=<id>`, `/visuals` y `/contacto`.
- Menú sin cambios: Inicio `/`, Servicios `/servicios`, El Estudio `/galeria`, Contacto `/contacto`, más la pastilla Visuals y el botón Reservar.
- `#precios` es un ancla **nueva**: solo añade.

## Referencias (análisis estructural + inspección; limitaciones abajo)
Capturas propias de la web actual hechas; de las referencias solo se pudo consultar el HTML/texto de algunas y una captura de NTS. **No se capturaron** las demás (ver «Pendiente»).

| Referencia | Qué se toma (transformado) |
|---|---|
| **NTS (nts.live)** | Lo primero que ves es información de la sala, con tono corto e informal y sin superlativos. → Franja superior con el horario real y coordenadas, sin estado en directo (ver «Cambios v2»). |
| **Teenage Engineering (teenage.engineering)** | Etiquetas de especificación en minúscula y mono, separadas por barras; nada de adjetivos. → Pies de foto y fichas técnicas en mono («Apollo Solo / Universal Audio»). |
| **Press Play On Tape (Awwwards, SOTD nov-2023)** | Dos tintas (casi negro `#150C0F` + blanco) y una identidad de sonido muy sobria. → Mantener la paleta corta; el color lo ponen las fotos. |
| **Mooders (estudio de sonido, París)** | Navegación mínima (Works / Services / Studio / Contact) y CTA «Contact us» siempre visible. → Menú de 4 enlaces + Reservar. |
| **Competencia local**: la búsqueda «estudio de grabación Las Palmas» no devolvió webs de competidores directos útiles; el patrón del sector que sí aparece (cal.com: precio + calendario) confirma que **reservar con precio visible** es la convención. |

Convenciones que mantenemos: precio y reserva visibles, horario y mapa, reproductor con muestras reales.
Huecos del sector que resolvemos: (a) precio «desde» invisible, (b) embeds pesados al abrir, (c) fotos de equipo ocultas o de stock, (d) sin CTA fijo en móvil, (e) texto vago.
Hueco visual: casi nadie usa **la luz de color real del cuarto** como identidad; los estudios van de negro + neón genérico o de madera cálida.

## Concepto
**Nombre: «Sesión en curso»** (del cartel real *DO NOT DISTURB — RECORDING IN PROGRESS* que cuelga en la cabina de voz, visible en `PHOTOS-GOOGLE-MAP-G-STUDIOS3.jpg`).

**La idea en una frase:** la portada es la puerta de la cabina a oscuras: una *hoja de sesión* de papel pone precio a cada toma, el horario se lee de un vistazo y las fotos reales del cuarto traen la única luz de color.

- **Vocabulario visual:** negro de cabina `#050505`; ámbar como único color de interfaz; papel hueso para la hoja de sesión (lo que se apunta en el estudio); fotos reales a sangre **sin oscurecer** (el color de los LED es de las fotos, no de la UI); filetes de 1 px; etiquetas de máquina en mono (coordenadas, números de toma); una tira LED de 3 px en la parte superior de cada sección con el tono dominante de su foto; viñeta de estrella de cuatro puntas (clip-path, tomada del brillo del logo; el logo no se redibuja).
- **Vocabulario verbal:** sala, cuarto, toma, hoja de sesión, cabina, calle Drago, «cadena», «se graba», «sale de la sala». Tuteo. Frases cortas, sin superlativos.
- **Detalles de oficio (solo de este cliente):**
  1. Franja de horario estático (L–V 16–22, Sáb 10–00, Dom 15–22, hora de Canarias) con las coordenadas.
  2. Hoja de sesión numerada «01 / 02 / 03» con precios reales como filas de una pista (tracklist).
  3. Coordenadas **28°06′N · 15°27′O · C. Drago** (derivadas de `geo` del JSON-LD: 28.1097266 / −15.4543178).
  4. Pie de foto en mono con el equipo real que aparece en cada imagen.
  5. Tira LED del color de la foto en cada sección.
- **Convenciones que rompemos a propósito:** (a) sin título centrado + subtítulo + rejilla; (b) el hero no centra el logo (el logo vive en la barra); (c) sin preloader; (d) los precios van en una tabla de papel (modo claro dentro de una página oscura), no en tarjetas.

## Dirección
- Exploradas: **segura** = misma estética oscura, tarjetas más limpias, tipografía nueva (encaje 4, diferenciación 2, coste bajo). **Atrevida** = página en modo «flyer de fotocopia» con cinta y rotaciones (diferenciación 5, pero choca con Visuals y con las fotos de LED; coste alto). **Elegida:** «Sesión en curso», mezcla 70 % segura (negro+ámbar, reservas y precios arriba) / 30 % atrevida (hoja de papel, tira LED, tipografía condensada enorme).
- **Detalle funcional firma: franja de horario estático** (sustituye al Piloto REC de v1).
  - Texto: `HORARIO · L–V 16–22 · SÁB 10–00 · DOM 15–22 · HORA DE CANARIAS`. Sin «abierto» ni «cerrado»; sin JS; sin estado calculado.
  - Fuente: en implementación se genera desde `STUDIO_HOURS` (`src/lib/schedule.ts`), la misma constante que usan las reservas. Se recomienda que el JSON-LD de `layout.tsx` también salga de ahí y se retire su copia propia.
  - **Nota (recuperar el piloto):** el piloto abierto/cerrado se podría recuperar si `get_occupied_slots` u otra RPC distinguiera los bloqueos de cierre (cierres y festivos) de las reservas, y existiera un calendario de festivos. Mientras tanto no se muestra estado.

## Tokens

### Color (por roles; el contraste de v2 se mide con herramienta)
La columna «Contraste» es un **objetivo** hasta tener la medición: script WCAG sobre el DOM renderizado y Lighthouse/axe, que añadirá el director.

| Rol | Token | Hex | Uso | Contraste (objetivo) |
|---|---|---|---|---|
| Fondo | `--cabina` | `#050505` | fondo de página (se mantiene `--background`) | base |
| Superficie | `--grafito` | `#0F0F0F` | paneles, formulario, reproductor | — |
| Borde | `--filete` | `#2A2A2A` | filetes 1 px | decorativo |
| Tinta | `--hueso` | `#EDE6D6` | texto principal sobre negro; fondo de la hoja de sesión | ≥ 4,5:1 sobre `#050505` |
| Tinta suave | `--muted` | `#8A8A8A` | texto secundario (se mantiene) | ≥ 4,5:1 sobre `#050505` y `#0F0F0F` |
| Acento | `--ambar` | `#F59E0B` | botón primario, enlaces, viñetas, foco | ≥ 4,5:1 sobre `#050505`; texto negro sobre ámbar ≥ 4,5:1 |
| Acento hover | `--ambar-hover` | `#FBB124` | hover del botón (más claro, no más oscuro) | texto `#050505` ≥ 4,5:1 |
| Tinta sobre papel | `--tinta` | `#111111` | texto sobre hueso y sobre `#FAFAFA` | ≥ 4,5:1 |
| Tinta suave sobre papel | `--tinta-suave` | `#5A5448` | texto secundario sobre hueso | ≥ 4,5:1 |
| Claro Visuals | `--visuals-bg` | `#FAFAFA` | sección Garage Visuals (ya existente en `/visuals`) | — |
| Éxito / error | `#4ADE80` / `#F87171` | (se mantienen) | estados de formulario; siempre con texto/icono | ≥ 4,5:1 sobre `#050505` |

**LED (solo decorativos, nunca texto, nunca botones):** violeta `#8B2BFF`, azul `#1F3BFF`, cian `#22D3EE`, lima `#A3C81A`, magenta `#C026D3`. Salen de las fotos reales. Se usan en la tira de 3 px de cada sección. **Regla:** una sola tira por sección y nunca degradados ni brillos (glow) en la UI.
**Excepción única al «nunca brillos»:** el guiño de rayos CSS de la sección «Lo que ha salido de la sala» (ver Movimiento): sutil, decorativo, detrás del texto y sin afectar al contraste.
**Ámbar sobre hueso o sobre `#FAFAFA` suspende contraste:** en secciones claras el ámbar solo se usa como relleno de bloque con texto `#111`, nunca como texto.
Evolución respecto a hoy: se mantienen negro y ámbar; desaparecen bronce y plata de los planes, los brillos de color y el verde de «Respuesta en 24 h»; entra el hueso como segunda tinta.

### Tipografía
| Rol | Boceto (solo fuentes del sistema) | Producción (`next/font`, subset latin, `display: swap`) |
|---|---|---|
| Display | `"Bahnschrift SemiCondensed", "Arial Narrow", "Roboto Condensed", Impact, sans-serif`; peso 700; mayúsculas; `letter-spacing: -0.005em` (**no** tracking-tighter) | **Big Shoulders Display** 800 (condensada, de etiqueta industrial) |
| Lectura | `system-ui, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`; 400/600 | **Archivo** 400/600 |
| Mono (datos, pies, precios, números de toma) | `ui-monospace, "Cascadia Mono", Consolas, "SF Mono", monospace` | **JetBrains Mono** 400/500 |

Sustituye Inter (única fuente hoy). Tres familias máximo. Escala 1,333: 12 / 16 / 21 / 28 / 37 / 50 / 67 / 89. Display con `clamp()`:
- H1 línea 1 «ESTUDIO DE GRABACIÓN»: `clamp(3.25rem, 12vw, 8.5rem)`, interlineado 0,9 (≈ 54 px a 390, ≈ 136 px a 1440).
- H1 línea 2 «en Las Palmas de Gran Canaria»: fuente de lectura 600, `clamp(1.125rem, 2.2vw, 1.75rem)`, **dentro del mismo `h1`** (conserva el SEO actual).
- H2: `clamp(2.25rem, 6vw, 4.5rem)`. Cuerpo 17–18 px, interlineado 1,6, medida ≤ 65 caracteres. Mono 13–14 px en mayúsculas con `letter-spacing: .06em`.

### Espacio, retícula y forma
- Base 8 px. Secciones de 72–144 px de alto interior (móvil 56–88 px); la densidad varía por sección.
- Retícula de 12 columnas, ancho máx. 1320 px, margen 24 px (16 px en móvil), gutter 24/16 px.
- Radios: 2 px en botones, etiquetas y fotos (esquinas casi rectas); nada de `rounded-full` ni `rounded-2xl`. Sin sombras; separación con filetes 1 px. Grano opcional (ruido SVG inline al 4–5 %) solo en la hoja de sesión.

## Estructura de la portada (orden y texto real)
Orden elegido por objetivo (reservar): horario y oferta primero, prueba (audio), lugar, submarca, dudas, contacto.

**0. Franja de horario + navegación** (sticky)
- `main id="contenido"` y enlace «Saltar al contenido» antes de la franja, como hoy.
- Franja de 32 px, estática: `HORARIO · L–V 16–22 · SÁB 10–00 · DOM 15–22 · HORA DE CANARIAS`; a la derecha en escritorio `28°06′N · 15°27′O · C. DRAGO`. En móvil solo el horario, en una o dos líneas. Generada desde `STUDIO_HOURS`.
- Barra: logo `logo-sin-fondo.png` (tamaño actual) · pastilla «Visuals» (se mantiene) · Inicio `/`, Servicios `/servicios`, El Estudio `/galeria`, Contacto `/contacto` · botón **Reservar** (ámbar, 2 px de radio). Móvil: logo + Visuals + hamburguesa (`aria-expanded`, ya existente).

**1. Hero «Sesión en curso»** — layout asimétrico, no centrado
- Escritorio: columnas 1–5 texto sobre negro, columnas 6–12 foto a sangre a la derecha. Móvil: foto 4:3 arriba, luego texto.
- Línea mono: `SALA DE GRABACIÓN · SINCE 2025` (el logo ya dice «Since 2025»).
- `h1` con `id="hero-title"`: **ESTUDIO DE GRABACIÓN** / *en Las Palmas de Gran Canaria*.
- Párrafo: «Voz, mezcla y producción para urbano, trap, rap, reggaeton, bachata, salsa, drill y R&B. Videoclips y fotos con Garage Visuals.»
- CTA primario: **Reservar sesión — desde 20 €/h** → `/reservas`. Secundario (enlace con flecha): «Ver hoja de precios» → `#precios`. (El «20 €/h» sale del servicio «Grabación por hora»; se lee de la BD.)
- Fila mono: `LLAMA · 661 652 638` (`tel:+34661652638`). No se publica WhatsApp.
- Foto: `PHOTOS-GOOGLE-MAP-G-STUDIOS5.jpg` (micrófono RØDE con filtro antipop, luz lima). Sin overlay oscuro. Pie mono: «RØDE · filtro antipop · cabina de voz». `alt`: «Micrófono RØDE con filtro antipop en la cabina de voz del estudio, iluminada con luz lima». Tira LED lima `#A3C81A` bajo la foto.
- Un solo `priority` en esta imagen (LCP).

**2. Hoja de sesión (`#precios`, ancla nueva)** — fondo hueso `#EDE6D6`, texto `#111`, modo claro dentro de la página oscura
- Cabecera en columna izquierda (4 col): mono `HOJA DE SESIÓN` · H2 **Precios de la sala** · «Reservas con fecha y hora en la web. Pago, señal y cancelaciones: ver preguntas.»
- Tabla (8 col, `<table>` real con cabeceras):
  | N.º | Pack | Incluye | Duración | Precio | |
  |---|---|---|---|---|---|
  | 01 | 1 canción + producción | Grabación + mezcla + producción | 60 min | 58 € | Reservar |
  | 02 | 2 canciones + producción | Grabación + mezcla + producción | 60 min | 103 € | Reservar |
  | 03 | 3 canciones + producción | Grabación + mezcla + producción | 120 min | 150 € | Reservar |
  | — | Grabación por hora | Grabación por hora en estudio | 60 min | 20 € | Reservar |
  | — | Hora extra en pack canción + producción | Hora extra añadida a un pack | 60 min | 10 € | Reservar |
- Los datos vienen de `getActiveServices()` (BD), no hardcodeados; los de arriba son los observados en producción el 1-dic-2026. Las duraciones se leen de `duracion_minutos` (pack 2 canciones = 60 min, pack 3 canciones = 120 min) y están **pendientes de confirmar por el propietario**.
- Cada «Reservar» → `/reservas?servicio=<id>`.
- Pie: «Beats desde 30 €, fotos y videoclips en Garage Visuals.» + enlace **Ver todos los servicios** → `/servicios`.
- Estado de error/vacío: «Ahora mismo no podemos cargar los precios. Reserva en la web o escríbenos al 661 652 638.»
- Tira LED: ninguna aquí (el papel ya es el contraste). Móvil: cada fila pasa a bloque apilado (número + nombre arriba, precio + botón abajo); sin scroll horizontal.

**3. «Lo que ha salido de la sala»** — fondo `#050505` con guiño de rayos CSS, 3 columnas en escritorio
- Cabecera: mono `PRODUCCIONES` · H2 **Lo que ha salido de la sala** · «Producciones, artistas y proyectos que han pasado por Garage Studios.»
- Col. 1–3: foto vertical (recorte) `PHOTOS-GOOGLE-MAP-G-STUDIOS3.jpg` (cabina con el cartel Do not disturb) con pie mono «Cabina de voz · cartel Do not disturb — recording in progress». `alt`: «Cabina de voz del estudio con el cartel Do not disturb — recording in progress». Tira LED cian `#22D3EE`.
- Col. 4–7: lista numerada (`<ul>`): `00 Playlist oficial «Garage Studios»` · `01 Soba` · `02 Lejii` · `03 AlvaroDLC` · `04 Tayl3r` · `05 JoZeyy`. Cada fila es un botón con `aria-pressed`/`aria-current` y un enlace pequeño «Abrir en Spotify».
- Col. 8–12: **un solo** reproductor. Al principio, panel con «Cargar reproductor de Spotify» (el iframe se monta al pulsar; Spotify pone cookies). Al elegir otra fila se cambia el `src` del mismo iframe (altura 352).
- URLs de embed: las existentes en `SpotifyShowcase.tsx` (playlist `5gB03TgjLxXAeJLnPxfUTt`, Soba `4Ty0CXvHd3xj2Aul7SZGOX`, Lejii `69EhaiOgupBVTheEn3hiZy`, AlvaroDLC `7bhcIAOroiXKvLlfbMZVTz`, Tayl3r `2NyttLXvkkLjhP4fRkiJi5`, JoZeyy `0YkoClBB97wTJQcZF8cvCY`). Pasa de 6 iframes de 352 px a 1.
- Fondo: unos pocos haces finos de rayos, solo CSS (ver Movimiento), detrás del contenido.

**4. «El cuarto»** — mosaico asimétrico + ficha técnica (equipo y galería, sin crear ni eliminar rutas)
- Cabecera (izquierda, columna estrecha): mono `EL ESTUDIO` · H2 **El cuarto** · «Paneles acústicos, luz de color y el equipo justo para grabar sin distracciones.»
- Mosaico (8 col): una foto ancha y tres menores, sin overlay, con pie mono, todas sin personas:
  - `PHOTOS-GOOGLE-MAP-G-STUDIOS.jpg` (ancha): «Vista general del cuarto». `alt`: «Vista general de la sala del estudio con paneles acústicos y luz de color». Tira violeta `#8B2BFF`.
  - `PHOTOS-GOOGLE-MAP-G-STUDIOS2.jpg`: «Zona de descanso · sofá y paneles en luz azul». `alt`: «Sofá del estudio con paneles acústicos iluminados en azul». Tira azul `#1F3BFF`.
  - `PHOTOS-GOOGLE-MAP-G-STUDIOS4.jpg`: «Apollo Solo / Universal Audio». `alt`: «Interface Apollo Solo de Universal Audio sobre la mesa del estudio». Tira lima.
  - `PHOTOS-GOOGLE-MAP-G-STUDIOS6.jpg`: «FL Studio sobre pantalla + Apollo Solo». `alt`: «Pantalla con FL Studio abierto junto a la interface Apollo Solo». Tira magenta `#C026D3`.
  - La cabina (`STUDIOS3`) se usa en «Producciones» y no se repite aquí.
- Ficha técnica (4 col, `<dl>` en mono, texto real del cliente, corrigiendo «RHODE» → «RØDE»):
  - **Micrófonos:** 2× RØDE NT2 · RØDE NT1 · shield acústico
  - **Interface:** Apollo Solo · Focusrite 2i2 · SPL Gold Mike 9845
  - **Monitores:** M-Audio BX5 · 2× AKG (auriculares) · Samsung 55″ 4K
  - **Producción:** mesa Millenium · Alesis 64 (teclado) · FL Studio
- Enlace al final: **«Ver galería completa» → `/galeria`** (se mantiene la galería de la BD; el mosaico puede alimentarse de `getPublicGalleryImages(4)` con estas fotos de respaldo, siempre que no haya personas).

**5. «Después de la toma, la imagen» · Garage Visuals** — fondo claro `#FAFAFA`, tinta `#111`
- Composición **tipográfica**, sin fotos de personas. Nota: las fotos de trabajos de Visuals vuelven cuando el propietario confirme los permisos.
- Cabecera: mono `GARAGE VISUALS` · H2 **Después de la toma, la imagen** · «Videoclips en 4K, contenido para redes y sesiones de foto de artista, en la misma casa.» (texto del FAQ actual).
- Logo `visuals_logo.png` grande en un bloque propio, junto a las tres líneas de precio en mono, grandes y alineadas como filas de tarifa: «Sesión de fotos, 2 horas — 50 €» · «Grabación de videoclip — 90 €» · «Edición de videoclip — 75 €» (leídas de la BD). Un filete de 1 px entre filas; un bloque ámbar con texto `#111` como único relleno de color (ámbar nunca como texto sobre claro). Sin tira LED en esta sección.
- CTA: **Ver Garage Visuals** → `/visuals` (botón tinta `#111` con texto `#FAFAFA`).
- `alt` del logo: «Garage Visuals».

**6. «Antes de venir»** — FAQ, columna estrecha (7 col) con el título fijo (sticky) a la izquierda
- H2 **Antes de venir** · mono `PREGUNTAS FRECUENTES`.
- `<details>` nativos con las 8 preguntas actuales y sus respuestas **sin cambios** (de `FAQ.tsx`, incluido su texto actual sobre contacto): ¿Cómo puedo reservar una sesión? · ¿Tengo que pagar antes de ir al estudio? · ¿Cuánto dura una sesión de grabación? · ¿Puedo llevar mi propia instrumental? · ¿Hacéis mezcla y masterización? · ¿También hacéis videoclips y sesiones de fotos? · ¿Dónde está ubicado el estudio? · ¿Puedo pedir presupuesto para un proyecto completo?
- Cierre: «¿No encuentras lo que buscas? Escríbenos directamente» → `#contacto`.
- No se añade ningún número ni enlace de WhatsApp.

**7. Contacto (`id="contacto"`)** — dos columnas, fondo `#0F0F0F`
- H2 **Cuéntanos qué quieres grabar** · «Te respondemos en menos de 24 horas con un presupuesto de producción musical, mezcla, masterización o videoclips a tu medida.»
- Columna datos, **sin foto**: el bloque de coordenadas ocupa ese hueco. Coordenadas en mono grande `28°06′N · 15°27′O` con «Calle Drago» (display + mono), dirección «C. Drago, 35010 · Las Palmas de Gran Canaria, Las Palmas»; tabla de horario (L–V 16:00–22:00 · Sáb 10:00–00:00 · Dom 15:00–22:00; en implementación desde `STUDIO_HOURS`); teléfono 661 652 638; email garagestudioslp@gmail.com; Instagram `@gstudios_lp`, TikTok `@garage_studios`; botón «Cómo llegar» → `https://maps.app.goo.gl/heSYXrycMkAFsBoCA`. **Mapa incrustado: se monta al pulsar** («Ver mapa»). Sin WhatsApp.
- Columna formulario: `ContactForm` existente con Turnstile y campo trampa (sin tocar la lógica; solo estilos). Etiquetas visibles, errores `aria-invalid`, privacidad sin marcar.
- Se elimina la píldora verde parpadeante; la promesa de 24 h queda en texto.

**8. Pie** (sin rediseño profundo): logo, «Music = Life», navegación, contacto, legal, créditos. Solo cambia a filetes 1 px, tipografía nueva y hueso/`#8A8A8A`.

## Componentes clave y estados
- **Franja de horario** (superior). Estados: único (texto estático en mono, color `#8A8A8A` con las coordenadas en hueso). Sin JS, sin `aria-live`.
- **Botón primario**: ámbar `#F59E0B`, texto `#050505`, mono/display 700, mayúsculas, 2 px de radio, alto ≥ 52 px. Hover: fondo `#FBB124`; foco: anillo 2 px ámbar offset 3 px (`#111` sobre fondos claros); activo: desplaza 1 px; deshabilitado: borde `#2A2A2A` y texto `#8A8A8A` con motivo visible.
- **Botón secundario**: contorno 1 px hueso, texto hueso; hover: relleno hueso/texto `#050505`.
- **Fila de la hoja de sesión**: reposo / hover (fondo `#E2DAC7`) / foco-visible (anillo `#111`) / servicio no disponible (fila gris con «No disponible ahora»).
- **Selector de producciones**: reposo, hover, activo (barra ámbar 3 px a la izquierda + `aria-current`), cargando (esqueleto 352 px), error (enlace «Abrir en Spotify»).
- **Foto con pie** (`<figure>`/`<figcaption>`): reposo y foco (enlace a galería); pie mono con equipo o lugar reales.
- **Bloque de precios de Visuals**: filas en mono con filete; reposo y foco del CTA.
- **FAQ `<details>`**: cerrado / abierto (símbolo `+`/`−`); sin animación de altura.
- **Barra de reserva móvil**: visible tras pasar el CTA del hero; alto 56 px + `env(safe-area-inset-bottom)`; «Reservar sesión — desde 20 €/h» + botón «Llamar» (`tel:`) de 48 px.
- **Mapa**: botón «Ver mapa» → monta iframe. **Spotify**: botón → monta iframe.

## Movimiento
- Principio: solo lo que informa. 120–200 ms en interfaz; nada retrasa leer.
- **Sin pulso** (se retira el del piloto REC).
- **Guiño de rayos (ligero, solo CSS), una única sección: «Lo que ha salido de la sala».** Unos pocos haces finos (3–5) con `linear-gradient` lineal ámbar a muy baja opacidad (≈ 0,05–0,10), inclinados, en una capa decorativa `aria-hidden` y `pointer-events: none` detrás del texto (`z-index` inferior). Sin glow, sin `blur`, sin morado-azul, sin vídeo ni imágenes. Animación lenta de opacidad o traslación (≥ 12 s por ciclo) solo dentro de `@media (prefers-reduced-motion: no-preference)`; con `reduce`, estático. Debe pasar la medición de contraste del texto encima (ver Accesibilidad). Es la **única excepción** a «nunca brillos».
- Cambio de reproductor: cross-fade del panel 150 ms.
- Hover de filas: color de fondo 120 ms.
- **Se eliminan**: intro loader, vídeo `rayos.webm` de la sección de planes, `ScrollReveal` (fade-up en cada bloque), escalados y brillos al pasar el ratón. Con `prefers-reduced-motion: reduce` no hay animación alguna (se mantiene la regla global actual de `globals.css`).
- Decisión para el propietario: el vídeo del logo 3D (`/videos/logo3d.mp4`) puede reaprovecharse como bucle de ≤ 6 s en el pie o en la página de reservas; no en la portada.

## Adaptación a móvil (390 px)
- Orden: franja de horario (32–48 px) → nav 60 px → foto hero 4:3 → H1 → párrafo → CTA a ancho completo (≥ 52 px) → fila de teléfono. CTA visible sin scroll (≈ 750 px de 844).
- H1 ≈ 54 px, 4 líneas; la línea secundaria en 18 px.
- Hoja de sesión: filas apiladas, precio y botón en la misma línea, objetivos ≥ 44 px.
- Producciones: lista de 6 filas arriba, reproductor debajo (352 px); la foto vertical pasa a franja 16:9 antes de la lista. Rayos: menos haces (2–3).
- Mosaico: una columna; fotos 4:3; pies bajo cada foto.
- Visuals: logo, tres filas de precio y CTA apilados; filas de ancho completo.
- FAQ a una columna; título no sticky.
- Contacto: bloque de coordenadas → datos → formulario; mapa al pulsar.
- Barra fija inferior de reserva + llamada. Sin menús que tapen el CTA.
- Objetivo de altura total: ≈ 8.000–9.000 px (hoy 15.713 px) por pasar de 6 iframes a 1, quitar 4 tarjetas de gear y reducir la galería. **Es una meta de diseño, no una medición.**

## Accesibilidad (WCAG 2.2 AA)
- **Contraste medido con herramienta:** el de v2 se mide con script WCAG sobre el DOM renderizado y Lighthouse/axe. La tabla de color queda como objetivo hasta tener la medición, que añadirá el director. Incluye texto sobre el fondo con rayos.
- Objetivo: ≥ 4,5:1 en texto y ≥ 3:1 en interfaz; ámbar nunca como texto sobre claro; LED nunca como texto.
- Un `h1` (`id="hero-title"`); H2 por sección; tabla con `<th scope>`; lista de artistas con botones y `aria-current`.
- Foco visible con anillo de 2 px en todos los interactivos; enlace «Saltar al contenido» hacia `main id="contenido"` (ya existe).
- Objetivos táctiles ≥ 44 px; ningún dato (precio, horario) dentro de una imagen; el logo de Visuals lleva `alt`.
- `alt` descriptivo en fotos de contenido (los pies mono son texto real); capa de rayos `aria-hidden`.
- Estados con texto además de color (error/éxito).
- `prefers-reduced-motion` respetado; iframes con `title`; reproductor y mapa no se cargan hasta pulsar.
- Orden de lectura coincide con el visual (hero: texto antes que foto en el DOM).

## Calidad
- **CWV objetivo (móvil):** LCP ≤ 2,5 s (foto del hero con `priority`, `sizes`, AVIF/WebP), CLS ≤ 0,1 (dimensiones reservadas), INP ≤ 200 ms (menos JS: sin framer-motion en la portada; la franja de horario ya no necesita JS).
- **SEO que se conserva:** `title` y `description` actuales de `page.tsx`, Open Graph, JSON-LD `MusicRecordingStudio` (dirección, teléfono, horario, `sameAs`), `h1` con «Estudio de grabación en Las Palmas de Gran Canaria», `/#contacto`. No cambia ninguna URL (sin 301). Recomendado: que el horario del JSON-LD salga de `STUDIO_HOURS`.
- **Legal:** aviso legal, privacidad y cookies en el pie (existentes); mapa y Spotify no se cargan antes de la acción del usuario; formulario con casilla de privacidad sin marcar. Las fotos de v2 no muestran personas.
- **Medición:** eventos de la sección Brief.

## Qué se conserva
Logo (`logo-sin-fondo.png`, sin redibujar) y «Music = Life»; negro `#050505` y ámbar `#F59E0B`; Garage Visuals y su pastilla en la barra; `/reservas?servicio=<id>` con servicios y precios de la BD; playlist y 5 artistas de Spotify; FAQ de 8 preguntas; contacto con Turnstile, mapa, horario y email; galería (`/galeria`); menú y anclas (ver «Anclas y rutas que no cambian»); JSON-LD; ISR (`revalidate = 3600`) y `revalidatePath("/")` desde el panel.

## Qué cambia
Se retira intro loader, vídeo de rayos y reveal en scroll; Inter por Big Shoulders Display + Archivo + JetBrains Mono; hero asimétrico con foto de micrófono; precios en hoja de papel; Spotify con un único reproductor; galería y gear pasan a mosaico con equipo real y pies; submarca Visuals en una sección clara tipográfica; franja de horario estático; barra móvil fija; guiño de rayos CSS en una sola sección; todas las fotos sin personas.

## Prueba anti-IA (autoevaluación sobre el papel, sin renderizar)
- Cambio de nombre: los pies («Apollo Solo», «C. Drago 28°06′N 15°27′O»), el horario en mono y el cartel de la cabina solo valen aquí → pasa.
- Diferencias frente a la plantilla: hero asimétrico con foto sin overlay, hoja de papel en vez de tarjetas, un solo reproductor, tipografía condensada enorme, Visuals tipográfico, estructura por tarea → ≥ 3.
- Señales visuales de IA: sin glassmorphism, sin degradados morado-azul, sin píldoras sobre títulos, sin palabra subrayada en cada título, sin fade-up, sin contadores, sin iconos de librería para servicios; los rayos son finos, ámbar y a muy baja opacidad, no un halo.
- Señales de copy: sin «transforma/eleva/descubre», sin preguntas retóricas de apertura, sin «experiencia única».
- Ritmo: hero asimétrico → papel claro con tabla → 3 columnas oscuras con rayos → mosaico → sección clara tipográfica → columna estrecha → dos columnas. Ninguna repite la anterior.
- Recuerdo en 3 s: **la hoja de papel con precios sobre la foto del micrófono con luz lima, y las coordenadas de calle Drago.**

## Rutas de fotos que usará el boceto (8)
1. `C:\Proyectos\Garage-Studios-Web\public\images\PHOTOS-GOOGLE-MAP-G-STUDIOS5.jpg` (hero)
2. `C:\Proyectos\Garage-Studios-Web\public\images\PHOTOS-GOOGLE-MAP-G-STUDIOS3.jpg` (producciones, vertical, recorte)
3. `C:\Proyectos\Garage-Studios-Web\public\images\PHOTOS-GOOGLE-MAP-G-STUDIOS.jpg` (cuarto, ancha)
4. `C:\Proyectos\Garage-Studios-Web\public\images\PHOTOS-GOOGLE-MAP-G-STUDIOS2.jpg` (cuarto, sofá y paneles)
5. `C:\Proyectos\Garage-Studios-Web\public\images\PHOTOS-GOOGLE-MAP-G-STUDIOS4.jpg` (cuarto, Apollo Solo)
6. `C:\Proyectos\Garage-Studios-Web\public\images\PHOTOS-GOOGLE-MAP-G-STUDIOS6.jpg` (cuarto, FL Studio + Apollo)
7. `C:\Proyectos\Garage-Studios-Web\public\images\visuals_logo.png` (sección Visuals)
8. `C:\Proyectos\Garage-Studios-Web\public\images\logo-sin-fondo.png` (logo de la barra; no se redibuja)

Son 6 fotos más 2 logos. Las fotos son pesadas: el Jefe las copia a `img\` en el boceto; en producción pasan por `next/image` (AVIF/WebP, `sizes`).

## Reglas
- Siempre: datos de precios, horario y servicios desde su fuente (BD / `STUDIO_HOURS`); texto real en cada bloque; fotos sin oscurecer con pie en mono y sin personas; un único acento (ámbar) en interfaz.
- Nunca: preloader, brillos de color (salvo la excepción de los rayos CSS), `tracking-tighter` en titulares, palabra resaltada en cada H2, cuatro tarjetas iguales, reseñas o cifras inventadas, disponibilidad o estado abierto/cerrado inventado, número o enlace de WhatsApp.

## Pendiente (contenido y verificaciones)
- [Confirmar duraciones: pack 2 canciones = 60 min, pack 3 canciones = 120 min, según la BD] → propietario → antes de maquetar la hoja.
- Permisos de foto: **resuelto con sustitución** (v2 sin personas). Reponer las fotos de trabajos en Visuals, producciones y contacto si el propietario confirma los permisos.
- [Reseñas reales de Google] → no se incluyen; bloque reservado solo si se aportan.
- [Medición de contraste con script WCAG y Lighthouse/axe sobre el DOM renderizado] → director, tras implementar/maquetar.
- [Capturas de referencias y Lighthouse móvil de la web actual] → no realizados en esta fase.
- [Investigar los 8 errores de consola de la carga actual] → fase de implementación.
- [Piloto abierto/cerrado] → recuperable solo si una RPC distingue los bloqueos de cierre y existe calendario de festivos.
- Limitación: las referencias se analizaron por texto/estructura (y una captura de NTS); no hay `research/referencias.md` ni capturas guardadas en esta entrega.
