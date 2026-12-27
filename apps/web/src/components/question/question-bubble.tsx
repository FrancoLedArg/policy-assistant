import * as m from "motion/react-m";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Message, MessageContent } from "@/components/ui/message";

/** The employee's question. It rises from the form when it is sent. */
export function QuestionBubble({ question }: { question: string }) {
  return (
    <m.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
      <Message align="end">
        <MessageContent>
          <Bubble variant="tinted" align="end">
            <BubbleContent>{question}</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </m.div>
  );
}
