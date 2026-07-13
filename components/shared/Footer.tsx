import Link from "next/link";
import { Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border/60 bg-background/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-10 sm:flex-row sm:px-6">
        <div className="flex items-center gap-2 font-heading text-lg font-semibold">
          <Sparkles className="h-4 w-4 text-primary" />
          Unbored
        </div>
        <p className="text-center text-sm text-muted-foreground">
          Curated evenings for when you&apos;re bored, overwhelmed, or both.
        </p>
        <div className="flex gap-4 text-sm text-muted-foreground">
          <Link href="/dashboard" className="hover:text-foreground">
            Dashboard
          </Link>
          <Link href="/community" className="hover:text-foreground">
            Community
          </Link>
        </div>
      </div>
    </footer>
  );
}
