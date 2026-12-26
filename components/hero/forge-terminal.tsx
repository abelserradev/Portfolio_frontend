'use client';

import { useEffect, useState } from 'react';

const LINEAS = [
  { texto: '$ buildforge init --idea="Nuevo producto"', clase: 'text-white font-semibold' },
  { texto: '[arch] Contratos de API y modelo de datos', clase: 'text-foundry-type-mute' },
  { texto: '[code] Frontend Next.js y API del portafolio', clase: 'text-forge-electric' },
  { texto: '[ship] Contenedor, Coolify y túnel', clase: 'text-foundry-type' },
  { texto: 'Listo para revisar en buildforge.work', clase: 'text-emerald-400 font-semibold' },
] as const;

/** Simula el paso de una idea a un despliegue; el botón vuelve a correrla. */
export default function ForgeTerminal() {
  const [visibles, setVisibles] = useState(0);
  const [corrida, setCorrida] = useState(0);

  useEffect(() => {
    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let indice = 0;
    let timer = 0;
    const avanzar = () => {
      if (reducido) {
        setVisibles(LINEAS.length);
        return;
      }
      indice += 1;
      setVisibles(indice);
      if (indice < LINEAS.length) {
        timer = window.setTimeout(avanzar, 620);
      }
    };
    timer = window.setTimeout(avanzar, reducido ? 0 : 480);
    return () => window.clearTimeout(timer);
  }, [corrida]);

  const terminada = visibles >= LINEAS.length;

  return (
    <div className="forge-card overflow-hidden">
      <div className="flex items-center gap-3 border-b border-white/[0.06] bg-white/[0.03] px-3 py-3 sm:px-4">
        <div className="flex shrink-0 items-center gap-2" aria-hidden>
          <span className="h-3 w-3 rounded-full bg-rose-500/80" />
          <span className="h-3 w-3 rounded-full bg-amber-500/80" />
          <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
        </div>
        <span className="min-w-0 flex-1 truncate text-center font-mono text-xs text-foundry-type-mute">
          <span className="sm:hidden">~/deploy</span>
          <span className="hidden sm:inline">buildforge:~/deploy</span>
        </span>
        <button
          type="button"
          className="shrink-0 font-mono text-xs text-foundry-type-dim transition-colors hover:text-foundry-brass"
          onClick={() => {
            setVisibles(0);
            setCorrida((n) => n + 1);
          }}
        >
          Reiniciar
        </button>
      </div>
      <div className="flex min-h-[220px] flex-col justify-between bg-[#0d0d11]/90 p-4 font-mono text-xs leading-relaxed sm:min-h-[280px] sm:p-5 sm:text-[13px]">
        <div className="min-w-0 space-y-2" aria-live="polite">
          {LINEAS.slice(0, visibles).map((linea) => (
            <p key={linea.texto} className={`${linea.clase} break-words`}>
              {linea.texto}
            </p>
          ))}
          {terminada ? (
            <p>
              <span className="text-foundry-brass">$</span>{' '}
              <span className="forge-cursor text-white">_</span>
            </p>
          ) : null}
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-4 text-[11px] text-foundry-type-dim">
          <span className="flex items-center gap-2">
            <span className={`h-2 w-2 rounded-full ${terminada ? 'bg-emerald-400' : 'bg-foundry-brass'}`} />
            {terminada ? 'Pipeline en reposo' : 'Armando el pipeline'}
          </span>
          <span>buildforge.work</span>
        </div>
      </div>
    </div>
  );
}
