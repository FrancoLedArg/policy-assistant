import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Message, MessageContent } from "@/components/ui/message";

/** Holds the answer's place until its first words arrive. */
export function SearchingBubble() {
  return (
    <Message>
      <MessageContent>
        <Bubble variant="muted">
          <BubbleContent>
            <span className="shimmer">Buscando en las políticas…</span>
          </BubbleContent>
        </Bubble>
      </MessageContent>
    </Message>
  );
}
