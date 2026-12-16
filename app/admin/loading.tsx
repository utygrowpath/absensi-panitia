export default function AdminLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Memuat halaman"
      className="flex flex-col gap-8 animate-pulse"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="space-y-2.5">
          <div className="h-7 w-52 rounded-lg bg-line" />
          <div className="h-4 w-32 rounded-md bg-line/70" />
        </div>
        <div className="flex items-center gap-2.5 rounded-full border border-line bg-ivory px-3.5 py-1.5 shadow-xs">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-line-strong border-t-navy" />
          <span className="text-[0.8125rem] font-medium text-ink-muted">
            Memuat data…
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="rounded-xl border border-line bg-ivory px-4 py-4 sm:px-5 sm:py-5"
          >
            <div className="h-7 w-12 rounded-md bg-line" />
            <div className="mt-2.5 h-4 w-24 rounded-md bg-line/70" />
          </div>
        ))}
      </div>

      <div className="panel overflow-hidden">
        <div className="border-b border-line px-4 py-3">
          <div className="h-4 w-40 rounded-md bg-line" />
        </div>
        <div className="divide-y divide-line">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center justify-between gap-4 px-4 py-3.5">
              <div className="h-4 w-44 rounded-md bg-line/80" />
              <div className="h-4 w-24 rounded-md bg-line/60" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
