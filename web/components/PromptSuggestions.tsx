"use client";

type Props = {
  onPick: (text: string) => void;
  disabled?: boolean;
};

const EXAMPLES = [
  "What is the expense ratio for this scheme?",
  "What is the minimum SIP amount?",
  "What is the exit load structure?",
];

export function PromptSuggestions({ onPick, disabled }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {EXAMPLES.map((q) => (
        <button
          key={q}
          type="button"
          disabled={disabled}
          onClick={() => onPick(q)}
          className="rounded-full border border-zinc-700/80 bg-zinc-900/60 px-3 py-1.5 text-left text-xs text-zinc-300 transition hover:border-sky-500/40 hover:bg-sky-950/30 hover:text-sky-100 disabled:opacity-40"
        >
          {q}
        </button>
      ))}
    </div>
  );
}
