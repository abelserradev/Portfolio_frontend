import { describe, expect, it } from 'vitest';
import {
  obtenerImagenMision,
  ordenarProyectosConImagen,
} from '@/lib/mission-images';
import type { PortfolioProject } from '@/lib/types/portfolio-project';

// El título por defecto 't' es identidad desconocida: no debe resolver still.
function stub(partial: Partial<PortfolioProject> & Pick<PortfolioProject, 'id'>): PortfolioProject {
  return {
    title: 't',
    description: 'd',
    tech_stack: null,
    created_at: '2026-01-01',
    visits: 0,
    ...partial,
  };
}

const MOBILE_GASTOS = {
  id: 1,
  title: 'Mobile Gastos · MVP en evolución',
  live_url: 'https://mobilegastos.buildforge.work/',
} as const;

const SAMBIL = {
  id: 2,
  title: 'SambilStore · e-commerce moderno',
  live_url: 'https://sambilstore.vercel.app/',
} as const;

const CONDOMINIO = {
  id: 3,
  title: 'Condominio BuildForge · recibos y cobros',
  live_url: 'https://buildforge.work/',
} as const;

const POKEMON = {
  id: 4,
  title: 'PokemonApp · cliente sobre la API oficial',
  live_url: 'https://pokemon.buildforge.work/home',
} as const;

const EXCHANGE = {
  id: 5,
  title: 'Exchange Rate · BCV y paralelo',
  live_url: 'https://exchangerate.buildforge.work/',
} as const;

const QUINIELA = {
  id: 6,
  title: 'Quiniela Mundial de fútbol 2026',
  live_url: null,
} as const;

describe('obtenerImagenMision', () => {
  it('S1 image_url de API gana, con trim, incluso si el título es Quiniela', () => {
    expect(
      obtenerImagenMision(
        stub({
          ...QUINIELA,
          image_url: '  https://cdn.example.com/quiniela.png  ',
        }),
      ),
    ).toBe('https://cdn.example.com/quiniela.png');
    expect(
      obtenerImagenMision(
        stub({
          ...MOBILE_GASTOS,
          image_url: 'https://cdn.example.com/gastos.png',
        }),
      ),
    ).toBe('https://cdn.example.com/gastos.png');
  });

  it.each([null, '', '   '] as const)(
    'S2 image_url %j usa identidad title/live_url, nunca el id numérico',
    (imageUrl) => {
      expect(
        obtenerImagenMision(
          stub({
            ...CONDOMINIO,
            image_url: imageUrl,
          }),
        ),
      ).toBe('/media/missions/condominio.png');
      expect(
        obtenerImagenMision(
          stub({
            id: 99,
            title: MOBILE_GASTOS.title,
            live_url: MOBILE_GASTOS.live_url,
            image_url: imageUrl,
          }),
        ),
      ).toBe('/media/missions/mobile-gastos.png');
    },
  );

  it.each([
    { ...MOBILE_GASTOS, expected: '/media/missions/mobile-gastos.png' },
    { ...SAMBIL, expected: '/media/missions/sambilstore.jpg' },
    { ...CONDOMINIO, expected: '/media/missions/condominio.png' },
    { ...POKEMON, expected: '/media/missions/pokemon.png' },
    { ...EXCHANGE, expected: '/media/missions/exchange-rate.png' },
    { ...QUINIELA, expected: null },
  ])(
    'S3 catálogo vivo $title con image_url null resuelve $expected',
    ({ id, title, live_url, expected }) => {
      expect(
        obtenerImagenMision(
          stub({
            id,
            title,
            live_url,
            image_url: null,
          }),
        ),
      ).toBe(expected);
    },
  );

  it('S4 Quiniela sin image_url no hereda exchange-rate.png', () => {
    const actual = obtenerImagenMision(
      stub({
        ...QUINIELA,
        image_url: null,
      }),
    );
    expect(actual).toBeNull();
    expect(actual).not.toBe('/media/missions/exchange-rate.png');
  });

  it('S5 identidad desconocida (title t, id 3) no resuelve still', () => {
    expect(obtenerImagenMision(stub({ id: 3, image_url: null }))).toBeNull();
    expect(obtenerImagenMision(stub({ id: 3 }))).toBeNull();
  });

  it('S6 Condominio se asigna por title; el host buildforge.work solo no asigna condominio.png', () => {
    expect(
      obtenerImagenMision(
        stub({
          id: 3,
          title: CONDOMINIO.title,
          live_url: null,
          image_url: null,
        }),
      ),
    ).toBe('/media/missions/condominio.png');

    const hostSolo = obtenerImagenMision(
      stub({
        id: 1,
        title: 't',
        live_url: 'https://buildforge.work/',
        image_url: null,
      }),
    );
    expect(hostSolo).toBeNull();
    expect(hostSolo).not.toBe('/media/missions/condominio.png');
  });

  it('S7 live_url basta si el title es el genérico t', () => {
    expect(
      obtenerImagenMision(
        stub({
          id: 99,
          title: 't',
          live_url: MOBILE_GASTOS.live_url,
          image_url: null,
        }),
      ),
    ).toBe('/media/missions/mobile-gastos.png');
    expect(
      obtenerImagenMision(
        stub({
          id: 4,
          title: 't',
          live_url: POKEMON.live_url,
          image_url: null,
        }),
      ),
    ).toBe('/media/missions/pokemon.png');
  });
});

describe('ordenarProyectosConImagen', () => {
  it('S10 pone featured primero y excluye misiones sin placa', () => {
    const actual = ordenarProyectosConImagen([
      stub({
        ...SAMBIL,
        image_url: null,
        is_featured: false,
      }),
      stub({
        ...QUINIELA,
        image_url: null,
        is_featured: true,
      }),
      stub({
        ...MOBILE_GASTOS,
        image_url: null,
        is_featured: true,
      }),
      stub({
        ...POKEMON,
        image_url: null,
        is_featured: false,
      }),
    ]);
    expect(actual.map((p) => p.id)).toEqual([1, 2, 4]);
  });
});
