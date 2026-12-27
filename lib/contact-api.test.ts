import { afterEach, describe, expect, it, vi } from 'vitest';
import { enviarContacto } from '@/lib/contact-api';

describe('enviarContacto', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('publica los cuatro datos en /contact', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ ok: true }),
    });
    vi.stubGlobal('fetch', fetchMock);

    await enviarContacto({
      name: 'Ana',
      email: 'ana@example.com',
      subject: 'Proyecto',
      message: 'Hola',
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toMatch(/\/contact$/);
    expect(init.method).toBe('POST');
    expect(JSON.parse(String(init.body))).toEqual({
      name: 'Ana',
      email: 'ana@example.com',
      subject: 'Proyecto',
      message: 'Hola',
    });
  });

  it('falla si la red se cae', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));

    await expect(
      enviarContacto({
        name: 'Ana',
        email: 'ana@example.com',
        subject: 'Proyecto',
        message: 'Hola',
      }),
    ).rejects.toThrow(/Failed to fetch/);
  });

  it('falla si falta la clave y la API responde 503', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 503,
        json: async () => ({ detail: 'El envío de correo no está configurado.' }),
      }),
    );

    await expect(
      enviarContacto({
        name: 'Ana',
        email: 'ana@example.com',
        subject: 'Proyecto',
        message: 'Hola',
      }),
    ).rejects.toThrow(/no se pudo enviar/i);
  });

  it('falla si la API no confirma el envío', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 502,
        json: async () => ({ detail: 'No se pudo enviar el mensaje.' }),
      }),
    );

    await expect(
      enviarContacto({
        name: 'Ana',
        email: 'ana@example.com',
        subject: 'Proyecto',
        message: 'Hola',
      }),
    ).rejects.toThrow(/no se pudo enviar/i);
  });
});
