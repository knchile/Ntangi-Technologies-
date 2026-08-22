export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-[4/3.4] w-full max-w-[560px]">
      {/* backdrop grid + gradient wash */}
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

      {/* orbit ring, echoing the brand mark */}
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full text-green-300/70"
        aria-hidden="true"
      >
        <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="0.4" strokeDasharray="1 3" />
      </svg>

      {/* primary panel: product/system mockup */}
      <div className="absolute left-[6%] top-[10%] w-[78%] overflow-hidden rounded-xl border border-ink-200 bg-white shadow-card-hover">
        <div className="flex items-center gap-1.5 border-b border-ink-100 bg-ink-50 px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-ink-200" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink-200" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink-200" />
          <span className="ml-3 h-2 w-28 rounded-full bg-ink-200" />
        </div>
        <div className="space-y-3 p-5">
          <div className="flex items-center justify-between">
            <div className="h-2.5 w-24 rounded-full bg-ink-200" />
            <div className="h-6 w-16 rounded-md bg-green-600" />
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-lg border border-ink-100 bg-ink-50 p-3">
              <div className="h-1.5 w-10 rounded-full bg-ink-300" />
              <div className="mt-2 h-4 w-12 rounded-full bg-ink-800" />
            </div>
            <div className="rounded-lg border border-ink-100 bg-ink-50 p-3">
              <div className="h-1.5 w-10 rounded-full bg-ink-300" />
              <div className="mt-2 h-4 w-12 rounded-full bg-ink-800" />
            </div>
            <div className="rounded-lg border border-green-100 bg-green-50 p-3">
              <div className="h-1.5 w-10 rounded-full bg-green-300" />
              <div className="mt-2 h-4 w-12 rounded-full bg-green-700" />
            </div>
          </div>
          <div className="flex items-end gap-1.5 pt-1">
            {[40, 65, 50, 80, 60, 90, 70].map((h, i) => (
              <div
                key={i}
                className="w-full rounded-t-sm bg-gradient-to-t from-green-600 to-gold-400"
                style={{ height: `${h * 0.5}px` }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* floating notification card */}
      <div className="absolute -right-2 top-[8%] flex w-44 items-center gap-3 rounded-lg border border-ink-200 bg-white p-3 shadow-card animate-fade-up">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">
          <svg viewBox="0 0 24 24" fill="none" className="h-4.5 w-4.5" aria-hidden="true">
            <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <div>
          <p className="text-xs font-semibold text-ink-900">New booking</p>
          <p className="text-[11px] text-ink-500">Confirmed just now</p>
        </div>
      </div>

      {/* code / API panel */}
      <div className="absolute bottom-[6%] left-[2%] w-[62%] rounded-xl border border-ink-800 bg-ink-900 p-4 shadow-card-hover">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-gold-400" />
          <span className="h-2 w-2 rounded-full bg-green-400" />
          <span className="ml-2 text-[10px] uppercase tracking-wide text-ink-400">system.status</span>
        </div>
        <div className="mt-3 space-y-1.5 font-mono text-[11px] leading-relaxed text-ink-300">
          <p><span className="text-green-400">POST</span> /api/payments <span className="text-ink-500">200 OK</span></p>
          <p><span className="text-gold-400">SYNC</span> inventory <span className="text-ink-500">complete</span></p>
          <p><span className="text-green-400">GET</span> /api/bookings <span className="text-ink-500">200 OK</span></p>
        </div>
      </div>

      {/* small floating metric chip */}
      <div className="absolute bottom-[24%] right-[4%] w-36 rounded-lg border border-ink-200 bg-white p-3 shadow-card">
        <p className="text-[11px] text-ink-500">System status</p>
        <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-green-700">
          <span className="h-1.5 w-1.5 rounded-full bg-green-500" /> Online
        </p>
      </div>
    </div>
  );
}
