import { obtenerConfigMarca } from '@/lib/site-config';
import ForgeTerminal from './forge-terminal';

/** Primera vista: pitch de marca y la terminal de despliegue. */
export default function HeroSection() {
  const marca = obtenerConfigMarca();

  return (
    <section
      id="inicio"
      className="relative flex min-h-[calc(100svh-4rem)] scroll-mt-20 items-center px-5 pb-28 pt-4 sm:px-8 sm:pt-16 lg:pb-16"
      aria-label="Presentación Buildforge"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-8">
        <div className="space-y-6 lg:col-span-7">
          <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {marca.brandTagline}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-foundry-type-mute sm:text-lg">
            {marca.brandPitch}
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a href="#misiones" className="foundry-cta">
              Ver proyectos
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center rounded-xl border border-white/10 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Hablemos
            </a>
          </div>
          <ul className="flex max-w-2xl flex-wrap gap-2 border-t border-white/[0.08] pt-6">
            {marca.servicesList.map((servicio) => (
              <li key={servicio} className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-foundry-type">
                {servicio}
              </li>
            ))}
          </ul>
        </div>
        <div className="max-lg:pr-16 lg:col-span-5">
          <ForgeTerminal />
        </div>
      </div>
    </section>
  );
}
