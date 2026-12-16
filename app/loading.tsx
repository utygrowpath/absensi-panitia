export default function RootLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Memuat halaman"
      className="flex flex-1 flex-col items-center justify-center gap-3 px-6 py-16"
    >
      <span className="h-8 w-8 animate-spin rounded-full border-3 border-line-strong border-t-navy" />
      <p className="text-[0.875rem] font-medium text-ink-muted">
        Memuat halaman…
      </p>
    </div>
  );
}
