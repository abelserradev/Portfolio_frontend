/** Diagrama de taller: idea → arquitectura → desarrollo → producto (única pieza didáctica). */
export default function ProcessTeachDiagram() {
  const steps = [
    { id: 'idea', label: 'Idea', hint: 'Brief / necesidad' },
    { id: 'arquitectura', label: 'Arquitectura', hint: 'Diseño / estructura' },
    { id: 'desarrollo', label: 'Desarrollo', hint: 'Implementación' },
    { id: 'producto', label: 'Producto', hint: 'Entrega' },
  ] as const;

  return (
    <figure
      className="forge-card mx-auto mt-10 max-w-3xl p-4 sm:p-6"
      aria-label="Proceso: idea, arquitectura, desarrollo, producto"
    >
      <figcaption className="mb-5 text-center font-display text-sm tracking-wide text-foundry-type-mute">
        De la idea al producto
      </figcaption>
      <svg
        viewBox="0 0 640 120"
        className="mx-auto hidden h-auto w-full max-w-2xl sm:block"
        role="img"
        aria-hidden
      >
        <defs>
          <marker
            id="foundry-arrow"
            markerWidth="8"
            markerHeight="8"
            refX="6"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L6,3 L0,6 Z" fill="#f97316" />
          </marker>
        </defs>
        {steps.map((step, i) => {
          const x = 40 + i * 160;
          return (
            <g key={step.id}>
              <rect
                x={x}
                y={28}
                width={100}
                height={64}
                rx={12}
                fill="#111116"
                stroke="#27272a"
                strokeWidth="1.5"
              />
              <text
                x={x + 50}
                y={66}
                textAnchor="middle"
                fill="#fafafa"
                fontFamily="system-ui, sans-serif"
                fontSize="11"
                fontWeight="700"
              >
                {step.label}
              </text>
              {i < steps.length - 1 ? (
                <line
                  x1={x + 108}
                  y1={60}
                  x2={x + 152}
                  y2={60}
                  stroke="#f97316"
                  strokeWidth="1.5"
                  markerEnd="url(#foundry-arrow)"
                />
              ) : null}
            </g>
          );
        })}
      </svg>
      <ol className="grid grid-cols-2 gap-3 sm:hidden">
        {steps.map((step) => (
          <li
            key={step.id}
            className="forge-card flex flex-col gap-1 p-3"
          >
            <span className="text-base font-semibold text-white">
              {step.label}
            </span>
            <span className="text-xs text-foundry-type-dim">{step.hint}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
