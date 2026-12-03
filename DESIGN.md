---
name: Noticias Argentinas
description: Una primera plana de papel cálido que muestra qué medios cubren cada historia y deja leer la nota completa sin salir.
colors:
  warm-paper: "#f6f2ea"
  newsprint: "#fffdf8"
  shaded-paper: "#efe9dd"
  ink-black: "#1b1814"
  sepia-ink: "#6b6255"
  press-red: "#ad2b20"
  press-red-deep: "#8a2018"
  press-red-wash: "#f6e3df"
  paper-rule: "#e3dbcd"
  rule-strong: "#cabfae"
typography:
  display:
    fontFamily: "'Iowan Old Style', 'Palatino Linotype', Palatino, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(2rem, 1.4rem + 2.4vw, 2.9rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "'Iowan Old Style', 'Palatino Linotype', Palatino, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(1.08rem, 1rem + 0.35vw, 1.28rem)"
    fontWeight: 600
    lineHeight: 1.16
    letterSpacing: "-0.014em"
  reading-title:
    fontFamily: "'Iowan Old Style', 'Palatino Linotype', Palatino, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(1.5rem, 1.2rem + 1.2vw, 2.1rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  brief:
    fontFamily: "'Iowan Old Style', 'Palatino Linotype', Palatino, Georgia, 'Times New Roman', serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.22
    letterSpacing: "-0.005em"
  body:
    fontFamily: "'Iowan Old Style', 'Palatino Linotype', Palatino, Georgia, 'Times New Roman', serif"
    fontSize: "calc(1.06rem * var(--note-scale, 1))"
    fontWeight: 400
    lineHeight: 1.7
  lede:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif"
    fontSize: "0.72rem"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0.14em"
  action:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif"
    fontSize: "0.78rem"
    fontWeight: 650
    lineHeight: 1.5
    letterSpacing: "0.06em"
rounded:
  pill: "999px"
  panel: "16px"
  field: "10px"
  notice: "6px"
  rule: "3px"
spacing:
  micro: "0.35rem"
  xs: "0.6rem"
  sm: "0.9rem"
  md: "1.2rem"
  lg: "1.6rem"
  xl: "2.2rem"
  page: "3.5rem"
components:
  source-chip:
    backgroundColor: "{colors.press-red-wash}"
    textColor: "{colors.press-red}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.35rem 0.7rem"
  source-chip-selected:
    backgroundColor: "{colors.press-red}"
    textColor: "{colors.newsprint}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.4rem 0.85rem"
    height: "2.75rem"
  filter-field:
    backgroundColor: "{colors.newsprint}"
    textColor: "{colors.ink-black}"
    rounded: "{rounded.field}"
    padding: "0.55rem 0.85rem"
    height: "2.75rem"
  pill-button:
    backgroundColor: "transparent"
    textColor: "{colors.ink-black}"
    typography: "{typography.action}"
    rounded: "{rounded.pill}"
    padding: "0.45rem 0.95rem"
    height: "2.75rem"
  matrix-dot:
    backgroundColor: "transparent"
    rounded: "{rounded.pill}"
    size: "0.55rem"
  matrix-dot-covered:
    backgroundColor: "{colors.press-red}"
    rounded: "{rounded.pill}"
    size: "0.55rem"
  reader-panel:
    backgroundColor: "{colors.newsprint}"
    rounded: "{rounded.panel}"
    padding: "1.4rem 1.35rem 1.7rem"
  reading-control-pill:
    backgroundColor: "{colors.newsprint}"
    rounded: "{rounded.pill}"
    padding: "0.2rem"
    height: "3rem"
---

# Design System: Noticias Argentinas

<!-- impeccable:design-map -->
Name: Noticias Argentinas
Colors: primary: press-red #ad2b20; neutral: warm-paper #f6f2ea; primary: press-red-deep #8a2018; primary: press-red-wash #f6e3df; neutral: newsprint #fffdf8; neutral: shaded-paper #efe9dd (+4 more in the sidecar)
Fonts: Iowan Old Style (display, headline, reading-title, brief, body); system-ui (lede, label, action)
Spacing: micro 0.35rem, xs 0.6rem, sm 0.9rem, md 1.2rem, lg 1.6rem, xl 2.2rem, page 3.5rem
Radius: pill 999px, panel 16px, field 10px, notice 6px, rule 3px
North Star: "La Primera Plana"
Elevation:
- Ambient Panel (claro): 0 1px 2px rgb(27 24 20 / 5%), 0 18px 40px -28px rgb(27 24 20 / 45%)
- Ambient Panel (oscuro): 0 1px 2px rgb(0 0 0 / 35%), 0 20px 44px -28px rgb(0 0 0 / 85%)
Don't:
- Don't rellenar botones o superficies grandes con el rojo de acento; no existe un botón primario sólido en este sistema.
- Don't introducir blanco puro (`#fff`), negro puro (`#000`) ni grises fríos: rompen la temperatura del papel.
- Don't agregar una segunda familia tipográfica ni mezclar serif en la interfaz.
- Don't usar radios mayores a 16px en superficies ni esquinas rectas en elementos accionables.
- Don't sumar sombras nuevas ni elevar filas de la matriz; la única sombra es la del panel de lectura.
- Don't convertir la portada en un feed de red social: nada de scroll infinito, avatares, contadores de interacción, botones de reacción ni perfiles.
- Don't usar versalitas ni tracking amplio en el cuerpo de la nota.
- Don't bajar etiquetas funcionales de 11px.
- Don't mostrar loaders sin texto que explique qué se está cargando.
Do:
- Do usar serif para títulos y cuerpo, y sans en versalitas espaciadas para etiquetas y controles.
- Do mantener el fondo en Papel Cálido y las superficies en Papel de Tapa; el contraste entre ambos es la separación base.
- Do reservar el Rojo Imprenta para señales pequeñas: filete, cobertura, chips, puntos, foco.
- Do separar bloques con filetes de 1px o punteados antes de recurrir a una sombra.
- Do respetar el mínimo táctil de 2.75rem en todo lo interactivo, incluidos los botones de texto.
- Do limitar el cuerpo de la nota a 68ch y centrarlo, con el control de lectura en cuatro pasos (100–145%).
- (+3 more)
Map: .impeccable/design.json
Map: web/src/index.css
Full: .impeccable/design-full.md (read a section when you need its detail)
