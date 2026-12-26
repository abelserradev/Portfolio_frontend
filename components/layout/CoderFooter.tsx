"use client";

import { obtenerConfigMarca } from '@/lib/site-config';

export default function CodeFooter() {
  const { brandName } = obtenerConfigMarca();

  return (
    <footer className="relative z-10 border-t border-white/[0.06] bg-foundry-ground/60 px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 font-mono text-xs text-foundry-type-dim sm:flex-row">
        <span>
          <span className="font-semibold text-white">buildforge.work</span>
          {' '}— {brandName}
        </span>
        <span>© {new Date().getFullYear()} {brandName}</span>
      </div>
    </footer>
  );
}
