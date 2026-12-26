'use client';

import { useEffect } from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      console.error('[global-error]', error);
    }
  }, [error]);

  return (
    <html lang="es">
      <body
        className="min-h-screen antialiased"
        style={{ background: '#0a0a0c', color: '#e4e4e7' }}
      >
        <div className="flex min-h-screen flex-col items-center justify-center px-4">
          <div
            className="max-w-md p-8 text-center"
            style={{
              border: '1px solid #27272a',
              background: '#111116',
              borderRadius: '16px',
              boxShadow: '0 12px 32px -18px rgba(0, 0, 0, 0.7)',
            }}
          >
            <h1 className="text-xl font-semibold" style={{ color: '#fafafa' }}>
              Buildforge no pudo iniciarse
            </h1>
            <p className="mt-2 text-sm" style={{ color: '#a1a1aa' }}>
              Recarga la página. Si persiste, prueba más tarde.
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-6 px-4 py-2 text-sm font-semibold uppercase tracking-wide"
              style={{ background: '#f97316', color: '#ffffff', borderRadius: '12px' }}
            >
              Reintentar
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
