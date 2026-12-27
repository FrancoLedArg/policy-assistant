import * as m from "motion/react-m";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

const REASONS = {
  rejected:
    "Quitamos la respuesta porque no pudimos verificar sus fuentes. Probá de nuevo.",
  incomplete: "La respuesta no se completó. Probá de nuevo.",
};

/** Replaces an answer that was cut short or whose citations are not verified. */
export function AnswerError({
  reason,
  onRetry,
}: {
  reason: keyof typeof REASONS;
  onRetry?: () => Promise<void>;
}) {
  return (
    <m.div
      className="flex flex-col items-start gap-2"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Alert variant="destructive">
        <AlertDescription>{REASONS[reason]}</AlertDescription>
      </Alert>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={() => void onRetry()}>
          Reintentar
        </Button>
      )}
    </m.div>
  );
}
