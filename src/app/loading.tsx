export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Cargando"
      className="flex min-h-[50vh] items-center justify-center"
    >
      <span aria-hidden="true" className="inline-block h-3 w-3 bg-accent motion-safe:animate-pulse" />
      <span className="sr-only">Cargando…</span>
    </div>
  );
}
