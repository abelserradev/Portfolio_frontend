/** Rejilla y resplandores del tablero de forja; no interceptan clics. */
export default function FoundryBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 foundry-sand" />
      <div className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.16)_0%,rgba(10,10,12,0)_70%)] blur-3xl" />
      <div className="absolute -right-40 top-1/3 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.12)_0%,rgba(10,10,12,0)_70%)] blur-3xl" />
      <div className="absolute bottom-0 left-1/4 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.1)_0%,rgba(10,10,12,0)_70%)] blur-3xl" />
    </div>
  );
}
