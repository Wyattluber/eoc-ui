// Small pieces that show up on most pages.
import { useState, type ReactNode } from "react";
import { cn } from "./lib/cn";
import { Button } from "./ui/button";
import type { Tone } from "./shell";

export function CopyButton({ value, label = "Copy", copiedLabel = "Copied" }: { value: string; label?: string; copiedLabel?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      className="h-7 px-2 text-xs"
      onClick={(e) => {
        e.stopPropagation();
        navigator.clipboard.writeText(value);
        setCopied(true);
        setTimeout(() => setCopied(false), 1200);
      }}
    >
      {copied ? copiedLabel : label}
    </Button>
  );
}

const TONE_TEXT: Record<Tone, string> = {
  success: "text-[var(--color-success)]",
  warning: "text-[var(--color-warning)]",
  danger: "text-red-300",
  info: "text-[var(--color-info)]",
  muted: "text-slate-100",
  accent: "text-violet-300",
};

/** One number with its name and a line underneath. The tone colours the value, nothing else. */
export function StatTile({ label, value, note, tone = "muted", className }: { label: string; value: ReactNode; note?: ReactNode; tone?: Tone; className?: string }) {
  return (
    <div className={cn("rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-3.5", className)}>
      <div className="text-xs font-medium text-muted-foreground">{label}</div>
      <div className={cn("mt-1 font-display text-xl font-bold tracking-tight", TONE_TEXT[tone])}>{value}</div>
      {note && <div className="mt-0.5 text-xs text-muted-foreground">{note}</div>}
    </div>
  );
}

/** A coloured word for a state ("running", "off"). */
export function ToneText({ tone = "muted", children, className }: { tone?: Tone; children: ReactNode; className?: string }) {
  return <span className={cn("font-medium", tone === "muted" ? "text-slate-400" : TONE_TEXT[tone], className)}>{children}</span>;
}
