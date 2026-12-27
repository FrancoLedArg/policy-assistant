"use client";

import { Chat, useChat } from "@ai-sdk/react";
import { useRef, useState } from "react";
import { AnswerStatus } from "@/components/question/answer-status";
import { ChatThread } from "@/components/question/chat-thread";
import { QuestionForm } from "@/components/question/question-form";
import { SuggestedQuestions } from "@/components/question/suggested-questions";
import { AnswerTransport } from "@/lib/answer-transport";
import type { ChatMessage } from "@/lib/chat-message";

/** Owns the conversation: suggestions first, then the thread, and the form. */
export function QuestionChat() {
  // `useChat` stops a chat of its own when Effects clean up, and Next.js runs
  // those cleanups when it hides this page. With ours, the answer keeps coming.
  const [chat] = useState(
    () => new Chat<ChatMessage>({ transport: new AnswerTransport() }),
  );
  const { messages, sendMessage, regenerate, stop, status } = useChat({ chat });
  const conversation = useRef<HTMLDivElement>(null);
  const isAnswering = status === "submitted" || status === "streaming";

  function ask(question: string) {
    void sendMessage({ text: question });
  }

  function askSuggestion(question: string) {
    ask(question);
    // The clicked button is about to disappear, and the focus with it.
    conversation.current?.focus();
  }

  return (
    <div className="mx-auto flex min-h-0 w-full max-w-3xl flex-1 flex-col">
      <div
        ref={conversation}
        tabIndex={-1}
        className="flex min-h-0 flex-1 flex-col outline-none"
      >
        {messages.length === 0 ? (
          <SuggestedQuestions onAsk={askSuggestion} />
        ) : (
          <ChatThread
            messages={messages}
            status={status}
            onRetry={regenerate}
          />
        )}
      </div>
      <AnswerStatus isAnswering={isAnswering} lastMessage={messages.at(-1)} />
      <QuestionForm onAsk={ask} onStop={stop} isAnswering={isAnswering} />
    </div>
  );
}
