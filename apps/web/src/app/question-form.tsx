"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { streamAnswer, UnverifiedAnswerError } from "@/lib/stream-answer";

const questionSchema = z.object({
  question: z
    .string()
    .trim()
    .min(1, "Escribí una pregunta.")
    .max(500, "La pregunta puede tener hasta 500 caracteres."),
});

type QuestionValues = z.infer<typeof questionSchema>;

export function QuestionForm() {
  const [answer, setAnswer] = useState("");
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<QuestionValues>({
    resolver: zodResolver(questionSchema),
    defaultValues: { question: "" },
  });

  async function onSubmit({ question }: QuestionValues) {
    setAnswer("");
    try {
      for await (const text of streamAnswer(question)) {
        setAnswer((current) => current + text);
      }
    } catch (error) {
      if (error instanceof UnverifiedAnswerError) {
        // Never leave an answer on screen whose sources could not be verified.
        setAnswer("");
        setError("root.server", {
          message:
            "Quitamos la respuesta porque no pudimos verificar sus fuentes. Probá de nuevo.",
        });
        return;
      }
      setError("root.server", {
        message: "No pudimos completar la respuesta. Probá de nuevo.",
      });
    }
  }

  const errorMessage = errors.question?.message ?? errors.root?.server?.message;

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
        <label htmlFor="question">Pregunta</label>
        <textarea
          id="question"
          rows={3}
          className="rounded border p-3"
          aria-invalid={errors.question ? true : undefined}
          aria-describedby={errorMessage ? "question-error" : undefined}
          {...register("question")}
        />
        {errorMessage ? (
          <p id="question-error" role="alert" className="text-red-700">
            {errorMessage}
          </p>
        ) : null}
        <button
          type="submit"
          disabled={isSubmitting}
          className="self-start rounded bg-black px-4 py-2 text-white disabled:opacity-50"
        >
          {isSubmitting ? "Respondiendo…" : "Preguntar"}
        </button>
      </form>
      <section
        aria-label="Respuesta"
        aria-live="polite"
        aria-busy={isSubmitting}
      >
        {answer}
      </section>
    </>
  );
}
