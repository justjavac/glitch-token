import type { Dictionary } from "@/i18n";

export function SiteFooter({ dict }: { dict: Dictionary }) {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-5xl flex-col items-start gap-1.5 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <span className="font-mono">{dict.site.name}</span>
        <span>{dict.site.evidenceNote}</span>
      </div>
    </footer>
  );
}
