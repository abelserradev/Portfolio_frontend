'use client';

import { useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { enviarContacto } from '@/lib/contact-api';
import {
  obtenerConfigContacto,
  obtenerConfigMarca,
  obtenerEnlacesSociales,
  type CanalContactoVisual,
} from '@/lib/site-config';

const CORREO_VISITANTE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function IconoGithubMarca(props: Readonly<{ size?: number; className?: string }>) {
  const { size = 20, className } = props;
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function IconoLinkedinMarca(props: Readonly<{ size?: number; className?: string }>) {
  const { size = 20, className } = props;
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function IconoInstagramMarca(props: Readonly<{ size?: number; className?: string }>) {
  const { size = 20, className } = props;
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function renderizarIconoCanal(canal: CanalContactoVisual) {
  switch (canal) {
    case 'mail':
      return <Mail size={20} />;
    case 'github':
      return <IconoGithubMarca size={20} />;
    case 'linkedin':
      return <IconoLinkedinMarca size={20} />;
    case 'instagram':
      return <IconoInstagramMarca size={20} />;
  }
}

function etiquetaVisible(canal: CanalContactoVisual, url: string): string {
  if (canal === 'mail') return url.replace(/^mailto:/, '');
  return url.replace(/^https?:\/\//, '');
}

/** Contacto real: redes de site-config y el formulario que entrega el mensaje. */
export default function RetroContactCard() {
  const marca = obtenerConfigMarca();
  const contacto = obtenerConfigContacto();
  const socialLinks = obtenerEnlacesSociales(contacto);
  const [aviso, setAviso] = useState('');
  const [enviando, setEnviando] = useState(false);
  const envioEnCurso = useRef(false);

  async function enviarFormulario(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (envioEnCurso.current) return;
    const form = evento.currentTarget;
    const datos = new FormData(form);
    const nombre = String(datos.get('nombre') ?? '').trim();
    const correo = String(datos.get('correo') ?? '').trim();
    const asunto = String(datos.get('asunto') ?? '').trim();
    const mensaje = String(datos.get('mensaje') ?? '').trim();
    if (!nombre || !correo || !asunto || !mensaje) {
      setAviso('Completa nombre, correo, asunto y mensaje.');
      return;
    }
    if (!CORREO_VISITANTE.test(correo)) {
      setAviso('El correo no es válido.');
      return;
    }
    envioEnCurso.current = true;
    setEnviando(true);
    setAviso('');
    try {
      await enviarContacto({
        name: nombre,
        email: correo,
        subject: asunto,
        message: mensaje,
      });
      form.reset();
      setAviso('Mensaje enviado.');
    } catch {
      // El visitante no debe leer que el correo llegó si la API falló
      setAviso('No se pudo enviar el mensaje.');
    } finally {
      envioEnCurso.current = false;
      setEnviando(false);
    }
  }

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-20 max-lg:pr-20 sm:px-8 lg:grid-cols-12 lg:px-8">
      <div className="space-y-6 lg:col-span-5">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Hablemos de tu proyecto
        </h2>
        <p className="leading-relaxed text-foundry-type-mute">
          {marca.brandRole}. {contacto.status}
        </p>
        <div className="space-y-3">
          {socialLinks.map(({ etiqueta, canal, url, ariaLabel }) => {
            const externo = url.startsWith('http');
            return (
              <a
                key={etiqueta}
                href={url}
                aria-label={ariaLabel}
                {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="forge-card flex items-center justify-between p-4"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 text-white">
                    {renderizarIconoCanal(canal)}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold capitalize text-white">{etiqueta}</span>
                    <span className="block font-mono text-xs text-foundry-type-mute">{etiquetaVisible(canal, url)}</span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-foundry-type-dim" aria-hidden />
              </a>
            );
          })}
        </div>
      </div>

      <form onSubmit={enviarFormulario} noValidate className="forge-card space-y-5 p-6 sm:p-8 lg:col-span-7">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <label className="block text-xs font-mono text-foundry-type-mute">
            Nombre
            <input name="nombre" required maxLength={120} autoComplete="name" className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-foundry-type-dim focus:border-foundry-brass focus:outline-none" />
          </label>
          <label className="block text-xs font-mono text-foundry-type-mute">
            Correo
            <input name="correo" type="email" required autoComplete="email" className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-foundry-type-dim focus:border-foundry-brass focus:outline-none" />
          </label>
        </div>
        <label className="block text-xs font-mono text-foundry-type-mute">
          Asunto
          <input name="asunto" required maxLength={160} className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white focus:border-foundry-brass focus:outline-none" />
        </label>
        <label className="block text-xs font-mono text-foundry-type-mute">
          Mensaje
          <textarea name="mensaje" rows={4} required maxLength={4000} className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white focus:border-foundry-brass focus:outline-none" />
        </label>
        <button type="submit" className="foundry-cta" disabled={enviando}>
          {enviando ? 'Enviando…' : 'Enviar'}
        </button>
        {aviso ? (
          <p className="rounded-xl border border-foundry-brass/30 bg-foundry-brass/10 p-4 text-sm text-foundry-type" role="status">
            {aviso}
          </p>
        ) : null}
      </form>
    </div>
  );
}
