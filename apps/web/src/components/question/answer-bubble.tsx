import { ArrivingText } from "@/components/question/arriving-text";
import { CitationList } from "@/components/question/citation-list";
import { CitationNumber } from "@/components/question/citation-number";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Message, MessageContent } from "@/components/ui/message";
import { parseAnswer } from "@/lib/parse-answer";

/** The answer. Its citations open only once the API has verified them. */
export function AnswerBubble({
  answer,
  isStreaming,
}: {
  answer: string;
  isStreaming: boolean;
}) {
  const { pieces, citations } = parseAnswer(answer);

  return (
    <Message>
      <MessageContent>
        <Bubble variant="muted">
          <BubbleContent>
            {pieces.map((piece, index) =>
              "text" in piece ? (
                <ArrivingText key={index} text={piece.text} />
              ) : (
                <CitationNumber
                  key={index}
                  citation={piece.citation}
                  disabled={isStreaming}
                />
              ),
            )}
          </BubbleContent>
        </Bubble>
        {!isStreaming && citations.length > 0 && (
          <CitationList citations={citations} />
        )}
      </MessageContent>
    </Message>
  );
}
