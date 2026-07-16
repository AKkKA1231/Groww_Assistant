export function HeaderBar() {
  return (
    <header className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md px-6 py-5 shadow-glow">
      <div className="mx-auto flex max-w-6xl flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-sky-400/90">
            Phase 9 · MF FAQ
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
            Assistant
          </h1>
        </div>
        <p className="max-w-xl text-sm leading-relaxed text-zinc-400">
          Facts-only answers from indexed scheme pages. Not investment advice. Each reply
          includes one official source link.
        </p>
      </div>
    </header>
  );
}
