import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";

const SUGGESTIONS = [
  "Un cliente quiere devolver una notebook 20 días después de la entrega. ¿Puede?",
  "Un cliente compró una notebook hace dos semanas y la batería está hinchada. Quiere traerla a la tienda. ¿Qué hacemos?",
  "¿Un empleado puede usar su descuento en un artículo de liquidación?",
];

/** What the employee sees before the first question. */
export function SuggestedQuestions({
  onAsk,
}: {
  onAsk: (question: string) => void;
}) {
  return (
    <Empty className="min-h-0 justify-start overflow-y-auto sm:justify-center">
      <EmptyHeader>
        <EmptyTitle>¿Qué necesitás resolver?</EmptyTitle>
        <EmptyDescription>
          Respondo con las políticas de la tienda y te muestro de dónde sale
          cada dato.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent className="max-w-lg">
        {SUGGESTIONS.map((question) => (
          <Button
            key={question}
            variant="outline"
            className="h-auto w-full justify-start py-2 text-left whitespace-normal"
            onClick={() => onAsk(question)}
          >
            {question}
          </Button>
        ))}
      </EmptyContent>
    </Empty>
  );
}
