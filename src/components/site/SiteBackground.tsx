export function SiteBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Soft tinted base */}
      <div className="absolute inset-0 bg-gradient-to-b from-clinic-soft via-background to-clinic-soft/60" />

      {/* Faded grid */}
      <div className="absolute inset-0 bg-grid bg-grid-fade opacity-70" />

      {/* Drifting color blobs */}
      <div className="absolute -top-40 -left-40 size-[44rem] rounded-full bg-clinic-blue/15 blur-3xl animate-drift-slow" />
      <div className="absolute top-[40%] -right-40 size-[40rem] rounded-full bg-clinic-mint/20 blur-3xl animate-drift-reverse" />
      <div className="absolute bottom-[-10%] left-[20%] size-[36rem] rounded-full bg-clinic-gold/10 blur-3xl animate-drift-slow [animation-delay:-6s]" />

      {/* Orbiting accent ring */}
      <div className="absolute top-[20%] left-[55%] size-[28rem] -translate-x-1/2 -translate-y-1/2 animate-orbit-slow opacity-60">
        <div className="absolute inset-0 rounded-full border border-clinic-blue/15" />
        <div className="absolute -top-1 left-1/2 -translate-x-1/2 size-2 rounded-full bg-clinic-blue/60 animate-pulse-glow" />
      </div>

      {/* Noise grain */}
      <div className="absolute inset-0 bg-noise mix-blend-multiply" />
    </div>
  );
}