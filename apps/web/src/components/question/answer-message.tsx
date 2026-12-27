import { memo } from "react";
import { AnswerBubble } from "@/components/question/answer-bubble";
import { AnswerError } from "@/components/question/answer-error";
import type { ChatMessage } from "@/lib/chat-message";
import { getMessageText } from "@/lib/get-message-text";

/**
 * An answer, or the reason it isn't shown.
 *
 * Once it stops arriving, its text only stays if the API verified it.
 * Memoized: while an answer arrives, the ones before it don't change.
 */
export const AnswerMessage = memo(function AnswerMessage({
  message,
  isStreaming,
  onRetry,
}: {
  message: ChatMessage;
  isStreaming: boolean;
  onRetry?: () => Promise<void>;
}) {
  const isVerified = message.metadata?.isVerified;

  if (isVerified || (isStreaming && isVerified === undefined)) {
    return (
      <AnswerBubble
        answer={getMessageText(message)}
        isStreaming={isStreaming}
      />
    );
  }
  return (
    <AnswerError
      reason={isVerified === false ? "rejected" : "incomplete"}
      onRetry={onRetry}
    />
  );
});
