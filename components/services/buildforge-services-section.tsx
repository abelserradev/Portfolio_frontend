'use client';

import { obtenerConfigMarca } from '@/lib/site-config';
import { dispararAbrirChat } from '@/lib/chat-events';
import ServicesMediaPlayer from './services-media-player';
import ProcessTeachDiagram from './process-teach-diagram';

export default function BuildforgeServicesSection() {
  const marca = obtenerConfigMarca();

  return (
    <section
      id="servicios"
      className="scroll-mt-24 border-t border-white/[0.05] px-5 py-20 sm:px-8 sm:py-24"
      aria-label="Servicios de software Buildforge"
    >
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Servicios
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-foundry-type-mute">
          {marca.brandPitch}
        </p>

        <ProcessTeachDiagram />

        <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {marca.servicesList.map((servicio) => (
            <li key={servicio} className="forge-card p-6 text-base font-medium text-white">
              {servicio}
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <ServicesMediaPlayer
            videoUrl={marca.servicesVideoUrl}
            posterUrl={marca.servicesPosterUrl}
            altPoster={`Servicios de software — ${marca.brandName}`}
          />
        </div>

        <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <a href="#misiones" className="foundry-cta">
            Ver proyectos
          </a>
          <button
            type="button"
            onClick={() => dispararAbrirChat({ intent: 'cotizacion' })}
            className="inline-flex justify-center rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            Solicitar cotización
          </button>
        </div>
      </div>
    </section>
  );
}
