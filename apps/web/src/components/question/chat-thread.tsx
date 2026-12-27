import type { ChatStatus } from "ai";
import { AnswerError } from "@/components/question/answer-error";
import { AnswerMessage } from "@/components/question/answer-message";
import { QuestionBubble } from "@/components/question/question-bubble";
import { SearchingBubble } from "@/components/question/searching-bubble";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller";
import type { ChatMessage } from "@/lib/chat-message";
import { getMessageText } from "@/lib/get-message-text";

/** The scrollable conversation. It follows the answer while it arrives. */
export function ChatThread({
  messages,
  status,
  onRetry,
}: {
  messages: ChatMessage[];
  status: ChatStatus;
  onRetry: () => Promise<void>;
}) {
  const lastMessage = messages.at(-1);
  // The request failed, or was stopped, before any of the answer arrived.
  const isUnanswered =
    lastMessage?.role === "user" && (status === "ready" || status === "error");

  return (
    <MessageScrollerProvider autoScroll>
      <MessageScroller className="flex-1">
        <MessageScrollerViewport aria-label="Conversación">
          <MessageScrollerContent aria-live="off" className="p-4">
            {messages.map((message) => (
              <MessageScrollerItem
                key={message.id}
                messageId={message.id}
                scrollAnchor={message.role === "user"}
              >
                {message.role === "user" ? (
                  <QuestionBubble question={getMessageText(message)} />
                ) : (
                  <AnswerMessage
                    message={message}
                    isStreaming={
                      status === "streaming" && message === lastMessage
                    }
                    // Retrying an older answer would drop what came after it.
                    onRetry={message === lastMessage ? onRetry : undefined}
                  />
                )}
              </MessageScrollerItem>
            ))}
            {status === "submitted" && (
              <MessageScrollerItem messageId="searching">
                <SearchingBubble />
              </MessageScrollerItem>
            )}
            {isUnanswered && (
              <MessageScrollerItem messageId="unanswered">
                <AnswerError reason="incomplete" onRetry={onRetry} />
              </MessageScrollerItem>
            )}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton />
      </MessageScroller>
    </MessageScrollerProvider>
  );
}
