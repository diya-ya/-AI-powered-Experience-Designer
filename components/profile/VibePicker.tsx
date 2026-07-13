"use client";

import { cn } from "@/lib/utils";
import { VIBE_OPTIONS } from "@/lib/constants";

interface VibePickerProps {
  selected: string[];
  onChange: (vibes: string[]) => void;
}

export function VibePicker({ selected, onChange }: VibePickerProps) {
  function toggle(vibe: string) {
    if (selected.includes(vibe)) {
      onChange(selected.filter((v) => v !== vibe));
    } else {
      onChange([...selected, vibe]);
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      {VIBE_OPTIONS.map((vibe) => (
        <button
          key={vibe}
          type="button"
          onClick={() => toggle(vibe)}
          className={cn(
            "rounded-full border px-4 py-2 text-sm transition-all",
            selected.includes(vibe)
              ? "border-primary bg-primary/10 text-primary"
              : "border-border hover:border-primary/30"
          )}
        >
          {vibe}
        </button>
      ))}
    </div>
  );
}
