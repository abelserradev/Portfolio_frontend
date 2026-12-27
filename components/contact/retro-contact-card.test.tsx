import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import RetroContactCard from '@/components/contact/retro-contact-card';

vi.mock('@/lib/contact-api', () => ({
  enviarContacto: vi.fn(),
}));

import { enviarContacto } from '@/lib/contact-api';

const enviar = vi.mocked(enviarContacto);

function valorCampo(etiqueta: string): string {
  const campo = screen.getByLabelText(etiqueta) as HTMLInputElement | HTMLTextAreaElement;
  return campo.value;
}

async function completarFormulario(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText('Nombre'), 'Ana Pérez');
  await user.type(screen.getByLabelText('Correo'), 'ana@example.com');
  await user.type(screen.getByLabelText('Asunto'), 'Quiero un sitio');
  await user.type(screen.getByLabelText('Mensaje'), 'Necesito una landing.');
}

describe('RetroContactCard', () => {
  it('envía el formulario y lo limpia cuando la API confirma', async () => {
    enviar.mockResolvedValue({ ok: true });
    const user = userEvent.setup();
    render(<RetroContactCard />);

    await completarFormulario(user);
    await user.click(screen.getByRole('button', { name: 'Enviar' }));

    expect(enviar).toHaveBeenCalledWith({
      name: 'Ana Pérez',
      email: 'ana@example.com',
      subject: 'Quiero un sitio',
      message: 'Necesito una landing.',
    });
    expect((await screen.findByRole('status')).textContent).toBe('Mensaje enviado.');
    expect(valorCampo('Nombre')).toBe('');
    expect(valorCampo('Correo')).toBe('');
    expect(valorCampo('Asunto')).toBe('');
    expect(valorCampo('Mensaje')).toBe('');
    expect(screen.queryByText(/no se envía solo/i)).toBeNull();
  });

  it('ignora un segundo envío mientras el primero sigue en curso', async () => {
    let resolver: (valor: { ok: true }) => void = () => undefined;
    enviar.mockImplementation(
      () =>
        new Promise((resolve) => {
          resolver = resolve;
        }),
    );
    const user = userEvent.setup();
    render(<RetroContactCard />);

    await completarFormulario(user);
    const boton = screen.getByRole('button', { name: 'Enviar' });
    await user.click(boton);
    await user.click(boton);
    expect(enviar).toHaveBeenCalledTimes(1);
    resolver({ ok: true });
    expect((await screen.findByRole('status')).textContent).toBe('Mensaje enviado.');
  });

  it('muestra error y conserva los datos si el envío falla', async () => {
    enviar.mockRejectedValue(new Error('No se pudo enviar el mensaje.'));
    const user = userEvent.setup();
    render(<RetroContactCard />);

    await completarFormulario(user);
    await user.click(screen.getByRole('button', { name: 'Enviar' }));

    const aviso = await screen.findByRole('status');
    expect(aviso.textContent).toBe('No se pudo enviar el mensaje.');
    expect(aviso.textContent).not.toContain('Mensaje enviado.');
    expect(valorCampo('Nombre')).toBe('Ana Pérez');
    expect(valorCampo('Correo')).toBe('ana@example.com');
    expect(valorCampo('Asunto')).toBe('Quiero un sitio');
    expect(valorCampo('Mensaje')).toBe('Necesito una landing.');
  });

  it('no llama a la API si falta un campo', async () => {
    const user = userEvent.setup();
    render(<RetroContactCard />);

    await user.type(screen.getByLabelText('Nombre'), 'Ana');
    await user.click(screen.getByRole('button', { name: 'Enviar' }));

    expect(enviar).not.toHaveBeenCalled();
    expect(screen.getByRole('status').textContent).toBe(
      'Completa nombre, correo, asunto y mensaje.',
    );
  });

  it('no llama a la API si el correo no es válido', async () => {
    const user = userEvent.setup();
    render(<RetroContactCard />);

    await user.type(screen.getByLabelText('Nombre'), 'Ana');
    await user.type(screen.getByLabelText('Correo'), 'correo-invalido');
    await user.type(screen.getByLabelText('Asunto'), 'Hola');
    await user.type(screen.getByLabelText('Mensaje'), 'Mensaje');
    await user.click(screen.getByRole('button', { name: 'Enviar' }));

    expect(enviar).not.toHaveBeenCalled();
    expect(screen.getByRole('status').textContent).toBe('El correo no es válido.');
  });
});
