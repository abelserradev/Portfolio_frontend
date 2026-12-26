import { MessageCircle } from 'lucide-react';

/** Foundry brass plate launcher — avoids cyber-purple assistant raster on the FAB. */
export function ChatFab({ onAbrir }: { readonly onAbrir: () => void }) {
  return (
    <button
      type="button"
      onClick={onAbrir}
      className="group fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-2xl border border-foundry-brass/70 bg-foundry-chrome shadow-[0_12px_28px_-12px_rgba(249,115,22,0.55)] transition-transform hover:scale-105 focus:outline-none focus-visible:ring-4 focus-visible:ring-foundry-brass/50 motion-reduce:transition-none sm:bottom-6 sm:right-6 sm:h-16 sm:w-16"
      aria-label="Abrir asistente de cotización BuildForge"
    >
      <span
        className="absolute inset-1 rounded-xl border border-foundry-brass/30 opacity-80"
        aria-hidden
      />
      <span className="relative font-display text-sm font-bold tracking-wide text-foundry-brass sm:text-base">
        {'</>'}
      </span>
      <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-foundry-brass text-white">
        <MessageCircle className="h-3 w-3" aria-hidden />
      </span>
    </button>
  );
}
