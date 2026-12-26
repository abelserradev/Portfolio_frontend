import type { PortfolioProject } from '@/lib/types/portfolio-project';

/**
 * La API de prod sigue llegando sin image_url. Los ids de Postgres no son
 * estables entre dumps, así que la placa de taller se elige por título o URL.
 * TODO: quitar estos fallbacks cuando cada proyecto tenga image_url durable.
 */
const FALLBACK_BY_MISSION: ReadonlyArray<{
  readonly claves: readonly string[];
  readonly imagen: string;
}> = [
  {
    claves: ['mobilegastos', 'mobile gastos', 'spend'],
    imagen: '/media/missions/mobile-gastos.png',
  },
  { claves: ['sambilstore', 'sambil'], imagen: '/media/missions/sambilstore.jpg' },
  // El live_url de Condominio es https://buildforge.work/, la home del estudio.
  { claves: ['condominio'], imagen: '/media/missions/condominio.png' },
  { claves: ['pokemon'], imagen: '/media/missions/pokemon.png' },
  {
    claves: ['exchangerate', 'exchange rate'],
    imagen: '/media/missions/exchange-rate.png',
  },
];

function textoCatalogo(
  project: Pick<PortfolioProject, 'title' | 'live_url'>,
): string {
  return `${project.live_url ?? ''} ${project.title ?? ''}`.toLowerCase();
}

function imagenLocalDeMision(
  project: Pick<PortfolioProject, 'title' | 'live_url'>,
): string | null {
  const texto = textoCatalogo(project);
  // Quiniela no tiene captura propia: no heredar la placa de otro proyecto.
  if (texto.includes('quiniela')) {
    return null;
  }
  const hallada = FALLBACK_BY_MISSION.find((entrada) =>
    entrada.claves.some((clave) => texto.includes(clave)),
  );
  return hallada?.imagen ?? null;
}

export function obtenerImagenMision(
  project: Pick<PortfolioProject, 'title' | 'live_url' | 'image_url'>,
): string | null {
  const fromApi = project.image_url?.trim();
  if (fromApi) {
    return fromApi;
  }
  return imagenLocalDeMision(project);
}

/** Featured first, then the rest that still have a resolvable plate image. */
export function ordenarProyectosConImagen(
  projects: readonly PortfolioProject[],
): PortfolioProject[] {
  const conPlaca = projects.filter((p) => obtenerImagenMision(p));
  return [...conPlaca].sort((a, b) => {
    const fa = a.is_featured === true ? 0 : 1;
    const fb = b.is_featured === true ? 0 : 1;
    if (fa !== fb) return fa - fb;
    return (a.sort_order ?? 0) - (b.sort_order ?? 0);
  });
}
