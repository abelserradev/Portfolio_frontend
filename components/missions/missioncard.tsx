"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { PortfolioProject } from '@/lib/types/portfolio-project';
import { obtenerUrlRedirectVisita } from '@/lib/api-config';
import {
  normalizarStatusProyecto,
  obtenerEtiquetaMision,
  obtenerSubtituloMision,
  obtenerTextoCtaMision,
} from '@/lib/mission-presentation';
import { obtenerImagenMision } from '@/lib/mission-images';

function subscribeReducedMotion(onChange: () => void): () => void {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false,
  );
}

/** Tarjeta de misión: la captura sale del catálogo, nunca de un mapa por id. */
export default function MissionCard({
  mission,
  destacada = false,
  enLayoutDestacado = false,
}: {
  readonly mission: PortfolioProject;
  readonly destacada?: boolean;
  readonly enLayoutDestacado?: boolean;
}) {
  const visitUrl = obtenerUrlRedirectVisita(mission.id);
  const tecnologias = (mission.tech_stack ?? '')
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);
  const hayUrlPublica = Boolean(mission.live_url && mission.live_url.trim().length > 0);
  const status = normalizarStatusProyecto(mission.status);
  const etiqueta = obtenerEtiquetaMision(status, hayUrlPublica);
  const subtitulo = obtenerSubtituloMision(status);
  const cta = obtenerTextoCtaMision(status, hayUrlPublica);
  const plateRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [plateVisible, setPlateVisible] = useState(false);
  const registered = prefersReducedMotion || plateVisible;
  const imagenMision = obtenerImagenMision(mission);
  const spanDestacada = destacada && !enLayoutDestacado ? 'md:col-span-2 lg:col-span-3' : '';

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }
    const el = plateRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setPlateVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.28, rootMargin: '0px 0px -8% 0px' },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [prefersReducedMotion]);

  return (
    <article
      ref={plateRef}
      className={`forge-card foundry-mission-plate group flex h-full flex-col overflow-hidden p-5 ${
        registered ? 'is-registered' : 'is-unsettled'
      } ${spanDestacada} ${destacada ? 'border-foundry-brass/40' : ''}`}
    >
      {imagenMision ? (
        <div className="relative mb-4 aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.06] bg-foundry-chrome">
          {/* Catalog stills are local fallbacks or absolute API URLs */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imagenMision}
            alt=""
            className="h-full w-full object-cover object-top"
          />
        </div>
      ) : null}

      <div className="mb-3">
        <span className={`inline-flex w-fit rounded-md border px-2 py-0.5 font-mono text-[10px] tracking-wide ${etiqueta.claseBadge}`}>
          {etiqueta.texto}
        </span>
      </div>

      <h3 className="text-xl font-bold text-white transition-colors group-hover:text-foundry-brass sm:text-2xl">
        {mission.title}
      </h3>
      {subtitulo ? (
        <p className="mt-1 text-xs text-foundry-brass">{subtitulo}</p>
      ) : null}
      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-foundry-type-mute sm:line-clamp-4">
        {mission.description}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {tecnologias.map((tech) => (
          <span
            key={tech}
            className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-xs text-foundry-type"
          >
            {tech}
          </span>
        ))}
      </div>
      <div className="mt-auto flex flex-col gap-3 border-t border-white/[0.06] pt-4 sm:flex-row sm:items-center sm:justify-between">
        {cta.puedeVisitar ? (
          <a
            href={visitUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-foundry-brass transition-colors hover:text-white"
          >
            {cta.texto}
          </a>
        ) : (
          <span className="text-sm text-foundry-type-dim">{cta.texto}</span>
        )}
      </div>
    </article>
  );
}
