"use client";

import { useProjects } from '@/hooks/useProjects';
import { particionarProyectosMisiones } from '@/lib/mission-presentation';
import MissionCard from './missioncard';
import FeaturedMissionBlock from './featured-mission-block';
import MissionsIntroBlock from './missions-intro-block';

export default function MissionGrid() {
  const { projects, isLoading, error } = useProjects();

  if (isLoading) {
    return (
      <section id="misiones" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 sm:px-8">
        <div className="py-20 text-center font-mono text-sm text-foundry-brass">
          <span>Cargando proyectos…</span>
        </div>
      </section>
    );
  }
  if (error) {
    return (
      <section id="misiones" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 sm:px-8">
        <div className="py-20 text-center font-mono text-sm text-foundry-type-mute">
          No se pudo leer el catálogo de proyectos
        </div>
      </section>
    );
  }

  const { destacados, resto } = particionarProyectosMisiones(projects);

  return (
    <section
      id="misiones"
      className="mx-auto max-w-7xl scroll-mt-24 border-t border-white/[0.05] px-5 py-20 sm:px-8"
    >
      <MissionsIntroBlock />

      {destacados.length > 0 ? (
        <div className="mb-14 sm:mb-16">
          <h2 className="mb-2 text-2xl font-bold tracking-tight text-foundry-brass sm:text-3xl">
            Proyecto destacado
          </h2>
          <p className="mb-8 text-sm text-foundry-type-dim sm:mb-10">
            Demos activas y en desarrollo
          </p>
          <div className="flex flex-col gap-10 sm:gap-12">
            {destacados.map((project) => (
              <FeaturedMissionBlock key={project.id} mission={project} />
            ))}
          </div>
        </div>
      ) : null}

      <h2 className="mb-8 text-2xl font-bold tracking-tight text-white sm:text-3xl">
        {destacados.length > 0 ? 'Otros proyectos' : 'Proyectos'}
      </h2>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {resto.map((project) => (
          <MissionCard key={project.id} mission={project} />
        ))}
      </div>
    </section>
  );
}
