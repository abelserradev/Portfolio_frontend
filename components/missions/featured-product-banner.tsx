'use client';

import { obtenerEnlaceEarlyAdopter } from '@/lib/mission-presentation';
import { obtenerUrlRedirectVisita } from '@/lib/api-config';

/** Banner fijo en home: el MVP con más tracción no se pierde entre el grid */
interface FeaturedProductBannerProps {
  readonly projectId: number;
  readonly demoUrl?: string | null;
}

export default function FeaturedProductBanner({
  projectId,
  demoUrl,
}: FeaturedProductBannerProps) {
  const visitUrl = obtenerUrlRedirectVisita(projectId);
  const earlyAdopterHref = obtenerEnlaceEarlyAdopter();
  const hayDemo = Boolean(demoUrl?.trim());

  return (
    <section
      id="producto-destacado"
      className="mx-auto max-w-7xl scroll-mt-24 px-5 pb-4 pt-2 sm:px-8 sm:pb-8"
      aria-label="Producto destacado Mobile Gastos"
    >
      <div className="forge-card p-6 sm:p-8">
        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Mobile Gastos · MVP en evolución
        </h2>
        <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-foundry-type-mute sm:text-base">
          Finanzas personales con demo web hoy y app móvil en desarrollo activo.
          Presupuestos, OCR de comprobantes y conversión BCV — orientado a salir al
          mercado (beta y tiendas en preparación).
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          {hayDemo ? (
            <a href={visitUrl} target="_blank" rel="noopener noreferrer" className="foundry-cta">
              Probar demo web
            </a>
          ) : null}
          <a
            href="#misiones"
            className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            Ver proyecto destacado
          </a>
          <a
            href={earlyAdopterHref}
            className="inline-flex items-center justify-center rounded-xl border border-foundry-brass/40 bg-foundry-brass/10 px-6 py-3 text-sm font-semibold text-foundry-brass transition-colors hover:bg-foundry-brass/20"
          >
            Early adopter
          </a>
        </div>
      </div>
    </section>
  );
}
