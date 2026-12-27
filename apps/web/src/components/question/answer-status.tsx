import type { ChatMessage } from "@/lib/chat-message";
import { getMessageText } from "@/lib/get-message-text";

/**
 * Tells screen readers how the last question is going.
 *
 * The answer is read once and only after it was verified. The thread itself is
 * silent, or it would be read word by word. Errors announce themselves.
 */
export function AnswerStatus({
  isAnswering,
  lastMessage,
}: {
  isAnswering: boolean;
  lastMessage: ChatMessage | undefined;
}) {
  return (
    <div role="status" className="sr-only">
      {isAnswering && "Buscando en las políticas…"}
      {!isAnswering &&
        lastMessage?.metadata?.isVerified &&
        getMessageText(lastMessage)}
    </div>
  );
}
