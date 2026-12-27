import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpIcon, SquareIcon } from "lucide-react";
import type { KeyboardEvent, MouseEvent } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Field, FieldDescription, FieldError } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group";

const questionSchema = z.object({
  question: z
    .string()
    .trim()
    .min(1, "Escribí una pregunta.")
    .max(500, "La pregunta puede tener hasta 500 caracteres."),
});

type QuestionValues = z.infer<typeof questionSchema>;

export function QuestionForm({
  onAsk,
  onStop,
  isAnswering,
}: {
  onAsk: (question: string) => void;
  onStop: () => Promise<void>;
  isAnswering: boolean;
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<QuestionValues>({
    resolver: zodResolver(questionSchema),
    defaultValues: { question: "" },
  });

  function submitQuestion({ question }: QuestionValues) {
    if (isAnswering) return;
    onAsk(question);
    reset();
  }

  function stopAnswer(event: MouseEvent) {
    // The button turns into the submit one before the browser ends this click.
    event.preventDefault();
    void onStop();
  }

  function submitOnEnter(event: KeyboardEvent<HTMLTextAreaElement>) {
    // While composing an accented character, Enter only accepts it.
    if (event.key !== "Enter" || event.shiftKey) return;
    if (event.nativeEvent.isComposing) return;
    event.preventDefault();
    event.currentTarget.form?.requestSubmit();
  }

  return (
    <form onSubmit={handleSubmit(submitQuestion)} className="p-4">
      <Field data-invalid={errors.question ? true : undefined}>
        <InputGroup>
          <InputGroupTextarea
            aria-label="Pregunta"
            aria-invalid={errors.question ? true : undefined}
            aria-describedby="question-help"
            placeholder="Escribí tu pregunta…"
            className="max-h-40 overflow-y-auto"
            onKeyDown={submitOnEnter}
            {...register("question")}
          />
          <InputGroupAddon align="block-end" className="justify-end">
            {/* One button for both, so it keeps the focus when it changes. */}
            <InputGroupButton
              type={isAnswering ? "button" : "submit"}
              variant="default"
              size="icon-sm"
              aria-label={isAnswering ? "Detener la respuesta" : "Preguntar"}
              onClick={isAnswering ? stopAnswer : undefined}
            >
              {isAnswering ? <SquareIcon /> : <ArrowUpIcon />}
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <div id="question-help">
          {errors.question ? (
            <FieldError className="text-center">
              {errors.question.message}
            </FieldError>
          ) : (
            <FieldDescription className="text-center text-xs">
              Cada pregunta se responde por separado: incluí todos los datos.
            </FieldDescription>
          )}
        </div>
      </Field>
    </form>
  );
}
