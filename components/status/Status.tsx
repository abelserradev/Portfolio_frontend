"use client";

import { motion } from 'framer-motion';
import { useGithub } from '@/hooks/useGithub';

export default function StatusPanel() {
  const { languages, isLoading, error } = useGithub();

  return (
    <section
      id="skills"
      className="scroll-mt-24 border-t border-white/[0.05] px-5 py-20 sm:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Stack en los repositorios
        </h2>
        <p className="mt-3 max-w-2xl text-foundry-type-mute">
          Lenguajes medidos desde la actividad pública de GitHub, no una lista fija.
        </p>

        {isLoading && (
          <p className="py-10 font-mono text-sm text-foundry-brass">Leyendo lenguajes…</p>
        )}
        {error && (
          <p className="py-10 font-mono text-sm text-foundry-type-mute">
            No se pudo leer el inventario: {error}
          </p>
        )}

        {!isLoading && !error && (
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {languages.map((skill) => (
              <li key={skill.name} className="forge-card p-4">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="truncate text-sm font-semibold text-white">{skill.name}</span>
                  <span className="font-mono text-xs tabular-nums text-foundry-brass">
                    {skill.percentage}%
                  </span>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/5">
                  <motion.div
                    className="h-full rounded-full bg-foundry-brass"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
