'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';
import { obtenerConfigContacto, obtenerConfigMarca } from '@/lib/site-config';

const enlacesNav = [
  { etiqueta: 'Inicio', href: '#inicio' },
  { etiqueta: 'Servicios', href: '#servicios' },
  { etiqueta: 'Proyectos', href: '#misiones' },
  { etiqueta: 'Stack', href: '#skills' },
  { etiqueta: 'Contacto', href: '#contacto' },
] as const;

/** El menú abierto estira la barra cerca de 294px; cerrada queda muy por debajo. */
const ALTO_BARRA_ABIERTA_MIN = 160;

function esClicSimple(evento: MouseEvent<HTMLAnchorElement>) {
  return evento.button === 0 && !evento.metaKey && !evento.ctrlKey && !evento.shiftKey && !evento.altKey;
}

function prefiereMenosMovimiento() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** El ancla nativa calcula el destino con el menú aún alto; hay que esperar al layout cerrado. */
function irAlAncla(href: string) {
  const destino = document.getElementById(href.slice(1));
  if (!destino) return;
  destino.scrollIntoView({
    behavior: prefiereMenosMovimiento() ? 'auto' : 'smooth',
    block: 'start',
  });
  if (window.location.hash !== href) {
    history.pushState(null, '', href);
  }
  // El hash nativo no mueve el foco si el destino no es enfocable.
  // El heading es más estrecho que la sección y el anillo no lo recorta overflow-x-hidden.
  const titulo = destino.querySelector('h1, h2');
  const foco = titulo instanceof HTMLElement ? titulo : destino;
  if (!foco.hasAttribute('tabindex')) foco.tabIndex = -1;
  foco.focus({ preventScroll: true });
}

/** Barra fija del tablero de forja; el spacer evita que el hero quede debajo. */
export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const spacerRef = useRef<HTMLDivElement>(null);
  const destinoTrasCierre = useRef<string | null>(null);
  const [alturaReserva, setAlturaReserva] = useState(64);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const marca = obtenerConfigMarca();
  const contacto = obtenerConfigContacto();

  useEffect(() => {
    const barra = navRef.current;
    if (!barra) return;
    const sincronizar = () => setAlturaReserva(barra.offsetHeight);
    sincronizar();
    const obs = new ResizeObserver(sincronizar);
    obs.observe(barra);
    return () => obs.disconnect();
  }, [menuAbierto]);

  useEffect(() => {
    if (menuAbierto) return;
    const href = destinoTrasCierre.current;
    if (!href) return;

    let cancelado = false;
    let intentos = 0;
    let raf = 0;
    let reintento = 0;
    const intentar = () => {
      if (cancelado) return;
      const barra = navRef.current;
      const hueco = spacerRef.current;
      intentos += 1;
      if (!barra || !hueco) {
        if (intentos < 90) raf = requestAnimationFrame(intentar);
        else reintento = window.setTimeout(intentar, 160);
        return;
      }
      const altoBarra = barra.offsetHeight;
      // No scrollear con el spacer alto: al encogerse el heading volvería a quedar tapado.
      const layoutCerrado = altoBarra < ALTO_BARRA_ABIERTA_MIN && Math.abs(altoBarra - hueco.offsetHeight) <= 1;
      if (!layoutCerrado) {
        if (intentos < 90) raf = requestAnimationFrame(intentar);
        else if (intentos === 90) reintento = window.setTimeout(intentar, 160);
        return;
      }
      destinoTrasCierre.current = null;
      irAlAncla(href);
    };
    raf = requestAnimationFrame(intentar);
    return () => {
      cancelado = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(reintento);
    };
  }, [menuAbierto, alturaReserva]);

  return (
    <>
      <div ref={spacerRef} aria-hidden className="shrink-0" style={{ height: alturaReserva }} />
      <header
        ref={navRef}
        className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-foundry-ground/80 backdrop-blur-xl"
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#inicio" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-foundry-brass to-orange-700 text-white shadow-lg shadow-foundry-brass/20">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-lg font-bold tracking-tight text-white">
                {marca.brandName.toLowerCase() === 'buildforge' ? (
                  <>
                    Build<span className="text-foundry-brass">forge</span>
                  </>
                ) : (
                  marca.brandName
                )}
              </span>
              <span className="font-mono text-[10px] tracking-wider text-foundry-type-mute">
                buildforge.work
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-foundry-type-mute md:flex" aria-label="Secciones">
            {enlacesNav.map(({ etiqueta, href }) => (
              <a key={href} href={href} className="transition-colors hover:text-white">
                {etiqueta}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contacto"
              className="hidden items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-foundry-brass hover:bg-foundry-brass sm:inline-flex"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              {contacto.status}
            </a>
            <button
              type="button"
              className="rounded-lg border border-white/10 p-2 text-foundry-type-mute hover:bg-white/5 hover:text-white md:hidden"
              aria-expanded={menuAbierto}
              aria-controls="menu-movil"
              aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
              onClick={() => setMenuAbierto((abierto) => !abierto)}
            >
              {menuAbierto ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuAbierto ? (
          <nav
            id="menu-movil"
            className="space-y-1 border-t border-white/[0.06] bg-foundry-ground/95 px-5 py-4 md:hidden"
            aria-label="Secciones"
          >
            {enlacesNav.map(({ etiqueta, href }) => (
              <a
                key={href}
                href={href}
                className="block py-2 text-sm text-foundry-type hover:text-foundry-brass"
                onClick={(evento) => {
                  if (!esClicSimple(evento)) return;
                  evento.preventDefault();
                  destinoTrasCierre.current = href;
                  setMenuAbierto(false);
                }}
              >
                {etiqueta}
              </a>
            ))}
          </nav>
        ) : null}
      </header>
    </>
  );
}
