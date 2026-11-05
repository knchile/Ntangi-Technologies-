export function FarmmapHeroVisual() {
  return (
    <div className="relative mx-auto aspect-[4/3.4] w-full max-w-[560px]">
      <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-green-50 via-white to-gold-50" />
      <div
        className="absolute inset-0 rounded-[28px] opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--color-ink-200) 1px, transparent 1px), linear-gradient(to bottom, var(--color-ink-200) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(ellipse at center, black 45%, transparent 78%)",
        }}
      />

      {/* boundary polygon with corner markers, echoing GPS boundary mapping */}
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <polygon
          points="22,70 18,38 42,20 78,28 82,62 58,80"
          fill="var(--color-green-100)"
          fillOpacity="0.5"
          stroke="var(--color-green-600)"
          strokeWidth="0.6"
          strokeDasharray="2 1.5"
        />
        {[
          [22, 70],
          [18, 38],
          [42, 20],
          [78, 28],
          [82, 62],
          [58, 80],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="1.6" fill="var(--color-gold-500)" />
        ))}
      </svg>

      {/* corner coordinate card */}
      <div className="absolute left-[6%] top-[12%] w-[46%] rounded-xl border border-ink-200 bg-white p-4 shadow-card-hover">
        <p className="text-[10px] font-semibold uppercase tracking-wide text-ink-400">Corner point</p>
        <p className="mt-1 font-mono text-[11px] text-ink-800">S 13&deg;36&apos;12&quot;</p>
        <p className="font-mono text-[11px] text-ink-800">E 29&deg;24&apos;05&quot;</p>
        <div className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold text-green-700">
          <span className="h-1.5 w-1.5 rounded-full bg-green-500" /> Marked
        </div>
      </div>

      {/* farm plan summary card */}
      <div className="absolute bottom-[8%] right-[2%] w-[54%] rounded-xl border border-ink-800 bg-ink-900 p-4 text-white shadow-card-hover">
        <p className="text-[10px] font-semibold uppercase tracking-wide text-ink-400">Farm plan</p>
        <div className="mt-2 grid grid-cols-2 gap-2 text-[11px]">
          <div>
            <p className="text-ink-400">Area</p>
            <p className="font-mono font-semibold">14.8 ha</p>
          </div>
          <div>
            <p className="text-ink-400">Boundary</p>
            <p className="font-mono font-semibold">1,620 m</p>
          </div>
        </div>
      </div>

      {/* NDVI-style swatch */}
      <div className="absolute right-[6%] top-[8%] h-14 w-14 rounded-lg border border-ink-200 bg-gradient-to-br from-gold-400 via-green-400 to-green-700 shadow-card" />
    </div>
  );
}
