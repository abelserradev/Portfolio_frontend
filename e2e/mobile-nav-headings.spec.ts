import { test, expect, type Page, type Locator } from '@playwright/test';

const HOME = 'http://localhost:3000/';

const ANCLAS_MOVIL = [
  {
    spec: 'S1',
    enlace: 'Inicio',
    seccion: '#inicio',
    heading: 'Desarrollo de software a medida',
  },
  {
    spec: 'S2',
    enlace: 'Servicios',
    seccion: '#servicios',
    heading: 'Servicios',
  },
  {
    spec: 'S3',
    enlace: 'Proyectos',
    seccion: '#misiones',
    heading: 'Proyectos',
  },
  {
    spec: 'S4',
    enlace: 'Stack',
    seccion: '#skills',
    heading: 'Stack en los repositorios',
  },
  {
    spec: 'S5',
    enlace: 'Contacto',
    seccion: '#contacto',
    heading: 'Hablemos de tu proyecto',
  },
] as const;

type MedicionHeading = {
  headingTop: number;
  headingBottom: number;
  navBottom: number;
  innerHeight: number;
  visible: boolean;
};

/** Evita POSTs de chat, cotización, analytics y visitas durante la navegación. */
async function abortarEscriturasDeRed(page: Page) {
  const abortar = (ruta: { abort: () => Promise<void> }) => ruta.abort();
  await page.route('**/chat/message', abortar);
  await page.route('**/chat/quote/submit', abortar);
  await page.route('**/analytics/event', abortar);
  await page.route('**/projects/*/visit', abortar);
}

async function rechazarAnalyticsSiAparece(page: Page) {
  const dialogo = page.getByRole('dialog', { name: 'Privacidad · analytics' });
  await expect(async () => {
    if (await dialogo.isVisible()) {
      await dialogo.getByRole('button', { name: 'Rechazar', exact: true }).click();
    }
    await expect(dialogo).toBeHidden();
  }).toPass({ timeout: 6000 });
}

async function esperarCatalogoDeProyectos(page: Page) {
  await expect(page.getByText('Cargando proyectos…')).toHaveCount(0, {
    timeout: 20000,
  });
}

async function abrirHome(page: Page, url = HOME) {
  await abortarEscriturasDeRed(page);
  await page.goto(url);
  await expect(
    page.getByRole('heading', { name: 'Desarrollo de software a medida' }),
  ).toBeVisible();
  await rechazarAnalyticsSiAparece(page);
  await esperarCatalogoDeProyectos(page);
}

async function esperarScrollAsentado(page: Page) {
  await page.waitForFunction(
    () => {
      const estado = window as Window & {
        __navScroll?: { y: number; t: number; quietos: number };
      };
      const y = window.scrollY;
      const ahora = performance.now();
      const prev = estado.__navScroll;
      if (!prev) {
        estado.__navScroll = { y, t: ahora, quietos: 0 };
        return false;
      }
      const quieto = Math.abs(prev.y - y) < 0.5;
      const quietos = quieto ? prev.quietos + 1 : 0;
      estado.__navScroll = { y, t: ahora, quietos };
      return quietos >= 4 && ahora - prev.t >= 80;
    },
    undefined,
    { timeout: 10000, polling: 100 },
  );
}

async function medirHeadingBajoBarra(
  page: Page,
  heading: Locator,
): Promise<MedicionHeading> {
  await expect(heading).toBeAttached();
  const cajaHeading = await heading.boundingBox();
  const cajaNav = await page.locator('header').boundingBox();
  const innerHeight = await page.evaluate(() => window.innerHeight);
  const visible = await heading.isVisible();
  if (!cajaHeading || !cajaNav) {
    throw new Error('Falta bounding box del heading o de la barra fija');
  }
  return {
    headingTop: cajaHeading.y,
    headingBottom: cajaHeading.y + cajaHeading.height,
    navBottom: cajaNav.y + cajaNav.height,
    innerHeight,
    visible,
  };
}

function registrarMedicion(etiqueta: string, medicion: MedicionHeading) {
  const linea = `[${etiqueta}] headingTop=${medicion.headingTop.toFixed(1)} headingBottom=${medicion.headingBottom.toFixed(1)} navBottom=${medicion.navBottom.toFixed(1)} innerHeight=${medicion.innerHeight} visible=${medicion.visible}`;
  console.log(linea);
  test.info().annotations.push({ type: 'medicion', description: linea });
}

function esperarHeadingBajoBarra(etiqueta: string, medicion: MedicionHeading) {
  registrarMedicion(etiqueta, medicion);
  expect(medicion.visible, `${etiqueta} visible`).toBe(true);
  expect(
    medicion.headingTop,
    `${etiqueta} headingTop >= navBottom`,
  ).toBeGreaterThanOrEqual(medicion.navBottom);
  expect(
    medicion.headingBottom,
    `${etiqueta} headingBottom > navBottom`,
  ).toBeGreaterThan(medicion.navBottom);
  expect(
    medicion.headingTop,
    `${etiqueta} headingTop < innerHeight`,
  ).toBeLessThan(medicion.innerHeight);
}

test.describe('nav móvil forge 390x844', () => {
  test.use({
    baseURL: 'http://localhost:3000',
    viewport: { width: 390, height: 844 },
  });

  test('S7 menú: Abrir menú / Cerrar menú y cinco enlaces en #menu-movil', async ({
    page,
  }) => {
    await abrirHome(page);

    const abrir = page.getByRole('button', { name: 'Abrir menú' });
    await expect(abrir).toBeVisible();
    await abrir.click();

    const cerrar = page.getByRole('button', { name: 'Cerrar menú' });
    await expect(cerrar).toBeVisible();

    const menu = page.locator('#menu-movil');
    await expect(menu).toBeVisible();
    for (const nombre of ['Inicio', 'Servicios', 'Proyectos', 'Stack', 'Contacto']) {
      await expect(menu.getByRole('link', { name: nombre, exact: true })).toBeVisible();
    }

    await cerrar.click();
    await expect(page.getByRole('button', { name: 'Abrir menú' })).toBeVisible();
    await expect(menu).toHaveCount(0);
  });

  for (const ancla of ANCLAS_MOVIL) {
    test(`${ancla.spec} ${ancla.enlace} deja el heading bajo la barra`, async ({
      page,
    }) => {
      await abrirHome(page);

      await page.getByRole('button', { name: 'Abrir menú' }).click();
      const menu = page.locator('#menu-movil');
      await expect(menu).toBeVisible();
      await menu.getByRole('link', { name: ancla.enlace, exact: true }).click();

      await expect(page.getByRole('button', { name: 'Abrir menú' })).toBeVisible();
      await expect(menu).toHaveCount(0);

      if (ancla.spec === 'S3') {
        await esperarCatalogoDeProyectos(page);
      }

      const heading = page
        .locator(ancla.seccion)
        .getByRole('heading', { name: ancla.heading, exact: true });
      await expect(heading).toBeAttached();
      await esperarScrollAsentado(page);

      const medicion = await medirHeadingBajoBarra(page, heading);
      esperarHeadingBajoBarra(ancla.spec, medicion);
    });
  }

  test('S6 #contacto con menú cerrado muestra Hablemos de tu proyecto', async ({
    page,
  }) => {
    await abrirHome(page);
    await expect(page.getByRole('button', { name: 'Abrir menú' })).toBeVisible();
    await expect(page.locator('#menu-movil')).toHaveCount(0);

    // Hash con menú cerrado: no abre el spacer alto del menú móvil.
    await page.evaluate(() => {
      window.location.hash = '#contacto';
    });

    const heading = page
      .locator('#contacto')
      .getByRole('heading', { name: 'Hablemos de tu proyecto', exact: true });
    await expect(heading).toBeInViewport({ timeout: 10000 });
    await esperarScrollAsentado(page);
    await expect(heading).toBeVisible();

    const medicion = await medirHeadingBajoBarra(page, heading);
    registrarMedicion('S6-movil-hash', medicion);
    expect(medicion.visible).toBe(true);
  });
});

test.describe('nav desktop 1280', () => {
  test.use({
    baseURL: 'http://localhost:3000',
    viewport: { width: 1280, height: 800 },
  });

  test('S6 Contacto desktop 1280 muestra Hablemos de tu proyecto', async ({
    page,
  }) => {
    await abrirHome(page);
    await expect(page.getByRole('button', { name: 'Abrir menú' })).toHaveCount(0);

    await page
      .getByRole('navigation', { name: 'Secciones' })
      .getByRole('link', { name: 'Contacto', exact: true })
      .click();

    const heading = page
      .locator('#contacto')
      .getByRole('heading', { name: 'Hablemos de tu proyecto', exact: true });
    await esperarScrollAsentado(page);
    await expect(heading).toBeVisible();

    const medicion = await medirHeadingBajoBarra(page, heading);
    registrarMedicion('S6-desktop-1280', medicion);
    expect(medicion.visible).toBe(true);
  });
});
