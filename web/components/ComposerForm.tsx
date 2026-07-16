"use client";

import { useState, type FormEvent } from "react";

type Props = {
  onSend: (text: string) => Promise<void>;
  disabled?: boolean;
  placeholder?: string;
};

export function ComposerForm({
  onSend,
  disabled,
  placeholder = "Ask about a scheme (indexed pages only)…",
}: Props) {
  const [value, setValue] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const text = value.trim();
    if (!text || disabled) return;
    setValue("");
    await onSend(text);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border-t border-zinc-800/80 bg-zinc-950/60 p-4 backdrop-blur-sm"
    >
      <label htmlFor="chat-input" className="sr-only">
        Message
      </label>
      <textarea
        id="chat-input"
        name="message"
        rows={2}
        maxLength={16000}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        disabled={disabled}
        placeholder={placeholder}
        className="w-full resize-y rounded-xl border border-zinc-700/80 bg-zinc-900/80 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-sky-500/50 focus:outline-none focus:ring-2 focus:ring-sky-500/20 disabled:opacity-50"
      />
      <div className="mt-3 flex justify-end">
        <button
          type="submit"
          disabled={disabled || !value.trim()}
          className="rounded-xl bg-sky-500 px-5 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Send
        </button>
      </div>
    </form>
  );
}
