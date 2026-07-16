"use client";

import type { ThreadOut } from "@/lib/types";

type Props = {
  threads: ThreadOut[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onNew: () => void;
  busy?: boolean;
};

export function ThreadRail({ threads, activeId, onSelect, onNew, busy }: Props) {
  return (
    <aside className="flex min-h-0 flex-col gap-3 rounded-2xl border border-zinc-800/80 bg-surface-raised/40 p-3 shadow-inner backdrop-blur-sm">
      <button
        type="button"
        onClick={onNew}
        disabled={busy}
        className="rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 shadow-md transition hover:brightness-110 disabled:opacity-50"
      >
        New conversation
      </button>
      <div className="min-h-0 flex-1 overflow-hidden rounded-xl border border-zinc-800/60 bg-zinc-950/50">
        <p className="border-b border-zinc-800/80 px-3 py-2 text-[0.65rem] font-semibold uppercase tracking-wider text-zinc-500">
          Threads
        </p>
        <ul className="scrollbar-thin max-h-[min(52vh,28rem)] overflow-y-auto">
          {threads.length === 0 ? (
            <li className="px-3 py-6 text-center text-xs text-zinc-500">No threads yet</li>
          ) : (
            threads.map((t) => {
              const active = t.id === activeId;
              return (
                <li key={t.id} className="border-b border-zinc-800/50 last:border-b-0">
                  <button
                    type="button"
                    onClick={() => onSelect(t.id)}
                    className={`w-full px-3 py-2.5 text-left font-mono text-xs transition ${
                      active
                        ? "bg-sky-950/60 text-sky-100 ring-1 ring-inset ring-sky-500/30"
                        : "text-zinc-400 hover:bg-zinc-900/80 hover:text-zinc-200"
                    }`}
                    title={t.id}
                  >
                    <span className="block truncate">{t.id.slice(0, 8)}…</span>
                    <span className="mt-0.5 block text-[0.65rem] font-sans font-normal text-zinc-600">
                      {t.created_at}
                    </span>
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </aside>
  );
}
