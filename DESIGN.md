---
name: Buildforge — Tablero de forja
description: Portafolio obsidiana con rejilla, naranja de fragua y terminal de despliegue.
colors:
  foundry-ground: "#0a0a0c"
  foundry-chrome: "#111116"
  foundry-brass: "#f97316"
  foundry-brass-deep: "#c2410c"
  foundry-type: "#e4e4e7"
  foundry-type-bright: "#fafafa"
  foundry-type-mute: "#a1a1aa"
  foundry-type-dim: "#71717a"
  foundry-seam: "#27272a"
  foundry-wood: "#17171f"
  foundry-wood-light: "#1c1c24"
  forge-electric: "#38bdf8"
  forge-cta-hover: "#ea580c"
typography:
  display:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 6vw, 3.75rem)"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0em"
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "JetBrains Mono, ui-monospace, Consolas, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "20px"
  lg: "32px"
  xl: "48px"
  section-y: "80px"
components:
  button-primary:
    backgroundColor: "{colors.foundry-brass}"
    textColor: "#ffffff"
    typography: "{typography.title}"
    rounded: "{rounded.md}"
    padding: "14px 24px"
  button-primary-hover:
    backgroundColor: "{colors.forge-cta-hover}"
    textColor: "#ffffff"
    rounded: "{rounded.md}"
    padding: "14px 24px"
  button-secondary:
    backgroundColor: "rgba(255,255,255,0.05)"
    textColor: "#ffffff"
    typography: "{typography.title}"
    rounded: "{rounded.md}"
    padding: "14px 24px"
  card:
    backgroundColor: "{colors.foundry-wood}"
    textColor: "{colors.foundry-type}"
    rounded: "{rounded.lg}"
    padding: "20px"
  input-field:
    backgroundColor: "rgba(0,0,0,0.4)"
    textColor: "#ffffff"
    rounded: "{rounded.md}"
    padding: "12px 16px"
  nav-chrome:
    backgroundColor: "{colors.foundry-ground}"
    textColor: "{colors.foundry-type-mute}"
    typography: "{typography.title}"
    rounded: "{rounded.sm}"
    padding: "16px 20px"
  chip:
    backgroundColor: "rgba(255,255,255,0.05)"
    textColor: "{colors.foundry-type}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "6px 12px"
---

# Design System: Buildforge — Tablero de forja

## Overview

**Creative North Star: "Tablero de forja"**

La home se lee como un tablero oscuro de estudio: fondo obsidiana, rejilla de 48px y un naranja de fragua que marca la acción. El visitante entra por una barra translúcida y un hero partido: pitch a la izquierda, terminal de pipeline a la derecha. Más abajo el catálogo real, los servicios y el contacto siguen la misma tarjeta redondeada, con borde fino y hover naranja.

El sistema rechaza el banco de patrones de madera, el latón, las placas cuadradas y los titulares de stencil. El azul eléctrico es el segundo acento, reservado a líneas de código y resplandores. No hay métricas inventadas ni proyectos que no vengan del catálogo.

**Key Characteristics:**
- Fondo obsidiana `#0a0a0c` con rejilla y resplandores naranja y azul
- Inter para titulares y lectura; JetBrains Mono para terminal, estado y metadatos
- Tarjetas de 16px de radio, borde blanco al 8% y sombra suave
- Naranja `#f97316` en CTA, foco, selección y marca
- Terminal del hero que escribe el pipeline y se puede reiniciar

## Colors

Obsidiana y zinc, con fragua naranja como acento principal y azul eléctrico como acento de código.

### Primary
- **Fragua** (`foundry-brass`): CTA primario, anillo de foco, selección de texto, hover de tarjeta y la sílaba `forge` de la marca.
- **Fragua profunda** (`foundry-brass-deep`): hover del botón de envío del chat y estados más oscuros del mismo naranja.
- **Hover de CTA** (`forge-cta-hover`): el primario pasa a este tono al apuntar.

### Secondary
- **Eléctrico** (`forge-electric`): líneas de pipeline y el resplandor derecho del fondo. No pinta CTAs.

### Neutral
- **Obsidiana** (`foundry-ground`): lienzo de página y barra.
- **Cromo** (`foundry-chrome`): marcos de captura y wells oscuros.
- **Madera** (`foundry-wood`, `foundry-wood-light`): nombres heredados; hoy son las caras oscuras de las tarjetas, no madera.
- **Costura** (`foundry-seam`): divisores y bordes discretos.
- **Tipo** (`foundry-type-bright` → `foundry-type` → `foundry-type-mute` → `foundry-type-dim`): titular, cuerpo, apoyo y metadato.

### Named Rules
**The Scarce Forge Rule.** El naranja llena el CTA, el foco y acentos finos. Si una pantalla se ve toda naranja, devolver superficie a la obsidiana.

**The Grid Stays Rule.** La rejilla de 48px forma parte del tablero pedido. No sustituirla por un fondo liso.

## Typography

**Display Font:** Inter
**Body Font:** Inter
**Label/Mono Font:** JetBrains Mono

**Character:** Inter carga el pitch y los títulos con peso alto y tracking cerrado. La mono queda en la terminal, el estado de disponibilidad y las URLs de contacto.

### Hierarchy
- **Display** (800, `text-4xl` a `text-6xl`, line-height 1.08, tracking tight): titular del hero.
- **Headline** (700, `text-3xl` a `text-4xl`): títulos de sección.
- **Title** (600, ~1.125rem): nombres de proyecto y enlaces de navegación.
- **Body** (400, 1rem / 1.125rem, leading-relaxed): pitch y descripciones.
- **Label** (mono, 0.75rem): terminal, rutas y metadatos de contacto.

### Named Rules
**The Mono Is Code Rule.** JetBrains Mono no titula secciones. Vive donde hay comando, ruta o estado de sistema.

## Layout

Contenedor máximo `max-w-7xl`, padding horizontal 20px y 32px desde `sm`. El hero es una columna en móvil y 7/5 desde `lg`. En anchos menores que `lg`, la terminal deja 64px a la derecha para que el lanzador del chat no tape las líneas. Las secciones usan `scroll-mt` bajo la barra fija de 64px. El catálogo separa el proyecto destacado del resto de la rejilla.

## Elevation & Depth

La profundidad sale de capas tonales, borde fino y una sombra negra suave. El hover de tarjeta añade un halo naranja con offset y blur. La barra usa blur de fondo porque es fija y translúcida, no como decoración suelta.

### Shadow Vocabulary
- **Tarjeta en reposo** (`0 12px 32px -18px rgba(0, 0, 0, 0.7)`): `.forge-card` y `.foundry-plate`.
- **Tarjeta al hover** (`0 12px 35px -12px rgba(249, 115, 22, 0.22)`): borde naranja y sombra con blur.
- **CTA** (`0 10px 24px -12px rgba(249, 115, 22, 0.8)`): botón primario.
- **Lanzador de chat** (`0 12px 28px -12px rgba(249, 115, 22, 0.55)`): botón fijo de cotización.

### Named Rules
**The Soft Shadow Rule.** Toda sombra lleva blur. Un bloque duro sin desenfoque no pertenece a este tablero.

## Shapes

Las tarjetas usan radio de 16px. Botones, campos e inputs usan 12px. Chips usan 8px. Los puntos de la terminal son círculos de 12px. No volver a placas de radio 0.

## Components

### Buttons
- **Shape:** radio 12px, Inter semibold, sin mayúsculas forzadas.
- **Primary (`.foundry-cta`):** relleno `#f97316`, texto blanco, padding 14px 24px; hover `#ea580c`; active baja 1px.
- **Secondary:** fondo blanco al 5%, borde blanco al 10%, texto blanco; hover aclara el fondo.

### Chips
- **Style:** borde blanco al 10%, fondo blanco al 5%, radio 8px, texto zinc.
- **State:** informan servicios del hero; no filtran el catálogo.

### Cards / Containers
- **Corner Style:** 16px.
- **Background:** degradado de `#14141a` a `#0d0d12`.
- **Shadow Strategy:** sombra suave en reposo; halo naranja al hover.
- **Border:** 1px blanco al 8%; al hover, naranja al 45%.
- **Internal Padding:** 20px a 32px.

### Inputs / Fields
- **Style:** fondo negro al 40%, borde blanco al 10%, radio 12px, texto blanco.
- **Focus:** borde naranja y el outline global de 2px con offset 3px.
- **Error:** el formulario de contacto pide completar los campos; no simula un envío.

### Navigation
Barra fija, fondo obsidiana al 80% y blur. Marca `Buildforge` con `forge` en naranja. Enlaces Inicio, Servicios, Proyectos, Stack y Contacto. En móvil, menú con botón de icono dibujado.

### Signature — Terminal de pipeline
Tarjeta del hero. Las líneas aparecen una a una y el botón Reiniciar las vuelve a correr. En 390px el texto parte de línea en vez de recortarse. Con movimiento reducido las líneas salen juntas. El cursor parpadea solo si el visitante no pidió menos movimiento.

## Do's and Don'ts

### Do:
- **Do** mostrar solo proyectos, stills y textos que vengan de la API o de la configuración del sitio.
- **Do** dejar el naranja para acción, foco y marca.
- **Do** partir las líneas de la terminal en móvil y reservar el hueco del chat.
- **Do** usar iconos dibujados, de librería o SVG, en filas de contacto y controles.
- **Do** respetar `prefers-reduced-motion` en la terminal y en el registro de tarjetas.

### Don't:
- **Don't** volver al fondo madera, al latón, a Big Shoulders o a placas de radio 0.
- **Don't** inventar clientes, cifras o un formulario que diga que el mensaje ya se envió.
- **Don't** recortar comandos de la terminal ni dejar el chat encima de esas líneas.
- **Don't** usar un glifo como `↗` en lugar de un icono.
- **Don't** cargar fuentes o CSS desde un CDN: la CSP solo permite estilos y fuentes propios.
