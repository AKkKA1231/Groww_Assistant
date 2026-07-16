"use client";

import type { MessageOut } from "@/lib/types";
import { ComposerForm } from "@/components/ComposerForm";
import { DebugPanel } from "@/components/DebugPanel";
import { MessageBubble } from "@/components/MessageBubble";
import { PromptSuggestions } from "@/components/PromptSuggestions";

type Props = {
  threadLabel: string | null;
  messages: MessageOut[];
  debug: Record<string, unknown> | null;
  onDismissDebug: () => void;
  onSend: (text: string) => Promise<void>;
  sending: boolean;
  composerDisabled: boolean;
};

export function ChatMainPanel({
  threadLabel,
  messages,
  debug,
  onDismissDebug,
  onSend,
  sending,
  composerDisabled,
}: Props) {
  return (
    <section className="flex min-h-[22rem] flex-1 flex-col overflow-hidden rounded-2xl border border-zinc-800/80 bg-surface-raised/30 shadow-lg backdrop-blur-sm md:min-h-0">
      <div className="border-b border-zinc-800/80 bg-zinc-950/50 px-4 py-3">
        <p className="text-[0.65rem] font-semibold uppercase tracking-wider text-zinc-500">
          Active thread
        </p>
        <p className="mt-0.5 truncate font-mono text-xs text-zinc-300">
          {threadLabel ?? "Select or create a conversation"}
        </p>
      </div>

      <div className="scrollbar-thin flex flex-1 flex-col gap-3 overflow-y-auto p-4">
        {messages.length === 0 ? (
          <div className="flex flex-1 flex-col justify-center gap-4 py-6">
            <p className="text-center text-sm text-zinc-500">
              No messages yet. Pick a thread or start a new one, then ask a factual question.
            </p>
            <div className="mx-auto max-w-lg">
              <p className="mb-2 text-center text-[0.65rem] font-semibold uppercase tracking-wider text-zinc-600">
                Try asking
              </p>
              <PromptSuggestions onPick={(t) => void onSend(t)} disabled={composerDisabled} />
            </div>
          </div>
        ) : (
          messages.map((m) => <MessageBubble key={`${m.id}-${m.created_at}`} message={m} />)
        )}
      </div>

      <DebugPanel data={debug} onClose={onDismissDebug} />

      <ComposerForm onSend={onSend} disabled={composerDisabled || sending} />
    </section>
  );
}
