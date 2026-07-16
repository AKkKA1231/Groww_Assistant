"use client";

import type { MessageOut } from "@/lib/types";

type Props = { message: MessageOut };

export function MessageBubble({ message }: Props) {
  const isUser = message.role === "user";
  return (
    <article
      className={`flex max-w-[min(92%,42rem)] flex-col gap-1 rounded-2xl border px-4 py-3 text-[0.9375rem] leading-relaxed shadow-sm ${
        isUser
          ? "ml-auto border-sky-500/25 bg-sky-950/50 text-zinc-100"
          : "mr-auto border-zinc-700/60 bg-surface-raised/90 text-zinc-100"
      }`}
    >
      <span className="font-mono text-[0.65rem] font-medium uppercase tracking-wider text-zinc-500">
        {message.role} · {message.created_at}
      </span>
      <p className="whitespace-pre-wrap text-zinc-100/95">{message.content}</p>
    </article>
  );
}
