import { QuestionChat } from "@/components/question/question-chat";
import { PagePanel } from "@/components/store/page-panel";

export default function QuestionsPage() {
  return (
    <PagePanel title="Consultas">
      <QuestionChat />
    </PagePanel>
  );
}
