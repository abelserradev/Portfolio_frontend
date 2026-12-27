/** Fuente única de env públicos — marca Buildforge y contacto freelance */

export type CanalContactoVisual = 'mail' | 'github' | 'linkedin' | 'instagram';

export interface SocialLinkDescriptor {
  readonly etiqueta: string;
  readonly canal: CanalContactoVisual;
  readonly url: string;
  readonly color: string;
  readonly ariaLabel: string;
}

export interface SiteBrandConfig {
  readonly brandName: string;
  readonly logoText: string;
  readonly brandRole: string;
  readonly brandTagline: string;
  readonly brandPitch: string;
  readonly servicesList: readonly string[];
  readonly servicesVideoUrl: string;
  readonly servicesPosterUrl: string;
}

export interface SiteContactConfig {
  readonly status: string;
  readonly email: string;
  readonly githubFullUrl: string;
  readonly linkedinFullUrl: string;
  readonly instagramUrl: string;
}

const DEFAULT_SERVICES = [
  'Aplicaciones web y móvil',
  'APIs y backends escalables',
  'Integraciones con IA',
  'MVP y despliegue a producción',
] as const;

const DEFAULT_INSTAGRAM = 'https://www.instagram.com/buildforge.work/';

/** Solo http(s) o vacío; evita javascript: y esquemas raros en el reproductor. */
export function normalizarUrlVideoServicios(raw: string | undefined): string {
  const trimmed = raw?.trim() ?? '';
  if (!trimmed) {
    return '';
  }
  const lower = trimmed.toLowerCase();
  if (lower === 'none' || lower === 'false' || lower === 'off') {
    return '';
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return '';
    }
    return trimmed;
  } catch {
    return '';
  }
}

function parseServicesList(raw: string | undefined): readonly string[] {
  if (!raw?.trim()) {
    return DEFAULT_SERVICES;
  }
  const trimmed = raw.trim();
  if (trimmed.startsWith('[')) {
    try {
      const parsed = JSON.parse(trimmed) as unknown;
      if (Array.isArray(parsed) && parsed.every((item) => typeof item === 'string')) {
        return parsed;
      }
    } catch {
      // fallback pipe-separated
    }
  }
  return trimmed.split('|').map((s) => s.trim()).filter(Boolean);
}

export function obtenerConfigMarca(): SiteBrandConfig {
  return {
    brandName: process.env.NEXT_PUBLIC_BRAND_NAME ?? 'Buildforge',
    logoText: process.env.NEXT_PUBLIC_LOGO_TEXT ?? '</BUILDFORGE>',
    brandRole:
      process.env.NEXT_PUBLIC_BRAND_ROLE ?? 'Estudio de desarrollo de software',
    brandTagline:
      process.env.NEXT_PUBLIC_BRAND_TAGLINE ?? 'Desarrollo de software a medida',
    brandPitch:
      process.env.NEXT_PUBLIC_BRAND_PITCH ??
      'Transformamos ideas en productos digitales: apps web, APIs robustas, soluciones móviles e integraciones con IA. Desde el MVP hasta producción, con enfoque en resultados para tu negocio.',
    servicesList: parseServicesList(process.env.NEXT_PUBLIC_SERVICES_LIST),
    servicesVideoUrl: normalizarUrlVideoServicios(
      process.env.NEXT_PUBLIC_SERVICES_VIDEO_URL,
    ),
    servicesPosterUrl:
      process.env.NEXT_PUBLIC_SERVICES_POSTER_URL?.trim() ||
      '/media/banner_frame.svg',
  };
}

export function obtenerConfigContacto(): SiteContactConfig {
  return {
    status:
      process.env.NEXT_PUBLIC_CONTACT_STATUS ??
      'EN LÍNEA // DISPONIBLE PARA PROYECTOS',
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? 'aj_serra@hotmail.com',
    githubFullUrl:
      process.env.NEXT_PUBLIC_GITHUB_URL ?? 'https://github.com/Abelserradev',
    linkedinFullUrl:
      process.env.NEXT_PUBLIC_LINKEDIN_URL ??
      'https://www.linkedin.com/in/abeljserraz',
    instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? DEFAULT_INSTAGRAM,
  };
}

export function obtenerEnlacesSociales(
  contacto: SiteContactConfig,
): readonly SocialLinkDescriptor[] {
  return [
    {
      etiqueta: 'mail',
      canal: 'mail',
      url: `mailto:${contacto.email}`,
      color: 'text-foundry-type-mute',
      ariaLabel: 'Enviar correo a Buildforge',
    },
    {
      etiqueta: 'github',
      canal: 'github',
      url: contacto.githubFullUrl,
      color: 'text-foundry-type',
      ariaLabel: 'GitHub de Buildforge',
    },
    {
      etiqueta: 'linkedin',
      canal: 'linkedin',
      url: contacto.linkedinFullUrl,
      color: 'text-foundry-brass',
      ariaLabel: 'LinkedIn de Buildforge',
    },
    {
      etiqueta: 'instagram',
      canal: 'instagram',
      url: contacto.instagramUrl,
      color: 'text-foundry-type-mute',
      ariaLabel: 'Instagram @buildforge.work',
    },
  ];
}
