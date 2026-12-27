import { HttpChatTransport, type UIMessageChunk } from "ai/ui";
import { EventSourceParserStream } from "eventsource-parser/stream";
import { answerEventsToChunks } from "@/lib/answer-events-to-chunks";
import type { ChatMessage } from "@/lib/chat-message";
import { getMessageText } from "@/lib/get-message-text";

/**
 * Connects `useChat` to our API, which keeps its own format.
 *
 * The API answers each question on its own, so only the last one is sent.
 */
export class AnswerTransport extends HttpChatTransport<ChatMessage> {
  constructor() {
    super({
      api: "/api/answers",
      prepareSendMessagesRequest: ({ messages }) => ({
        body: { question: getMessageText(messages[messages.length - 1]) },
      }),
    });
  }

  protected processResponseStream(
    stream: ReadableStream<Uint8Array<ArrayBuffer>>,
  ): ReadableStream<UIMessageChunk> {
    return stream
      .pipeThrough(new TextDecoderStream())
      .pipeThrough(new EventSourceParserStream())
      .pipeThrough(answerEventsToChunks());
  }
}
