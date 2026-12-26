import { QuestionForm } from "@/components/question-form";

export default function Home() {
  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-6 p-6">
      <h1 className="text-2xl font-semibold">Asistente de políticas</h1>
      <QuestionForm />
    </main>
  );
}
