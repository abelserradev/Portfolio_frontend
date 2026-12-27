import { obtenerBaseApiPortfolio } from '@/lib/api-config';

export interface ContactoEnviado {
  readonly name: string;
  readonly email: string;
  readonly subject: string;
  readonly message: string;
}

export interface ContactoRespuesta {
  readonly ok: boolean;
}

/** El formulario no abre el cliente de correo: el backend entrega el mensaje. */
export async function enviarContacto(input: ContactoEnviado): Promise<ContactoRespuesta> {
  const resp = await fetch(`${obtenerBaseApiPortfolio()}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
    signal: AbortSignal.timeout(20_000),
  });
  if (!resp.ok) {
    throw new Error('No se pudo enviar el mensaje.');
  }
  const cuerpo = (await resp.json()) as ContactoRespuesta;
  if (!cuerpo.ok) {
    throw new Error('No se pudo enviar el mensaje.');
  }
  return cuerpo;
}
