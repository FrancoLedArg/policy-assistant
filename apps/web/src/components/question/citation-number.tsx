import { Button } from "@/components/ui/button";
import { useOpenPolicy } from "@/hooks/use-open-policy";
import type { Citation } from "@/lib/citation";

/** The small number after a statement. It opens the section it comes from. */
export function CitationNumber({
  citation,
  disabled,
}: {
  citation: Citation;
  disabled: boolean;
}) {
  const openPolicy = useOpenPolicy();

  return (
    <Button
      disabled={disabled}
      aria-label={`Fuente ${citation.number}: ${citation.docId} § ${citation.heading}`}
      // The `after` area makes it easier to tap. Not selectable, so copying the
      // answer doesn't leave a number stuck to a word.
      className="relative mx-0.5 size-4 rounded-sm bg-source p-0 align-super text-[0.65rem] font-semibold text-source-foreground select-none after:absolute after:-inset-1.5 hover:bg-source/80 focus-visible:ring-ring"
      onClick={() => openPolicy(citation)}
    >
      {citation.number}
    </Button>
  );
}
