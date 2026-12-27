import type { UIMessageChunk } from "ai";
import type { EventSourceMessage } from "eventsource-parser";
import * as z from "zod";

const answerDeltaSchema = z.object({ text: z.string() });

// The answer is a single block of text, so its chunks share one id.
const TEXT_ID = "answer";

/** Translates the events of `POST /answers` into the chunks `useChat` reads. */
export function answerEventsToChunks() {
  let hasText = false;

  return new TransformStream<EventSourceMessage, UIMessageChunk>({
    transform({ event, data }, controller) {
      if (event === "delta") {
        const { text } = answerDeltaSchema.parse(JSON.parse(data));
        if (!hasText) controller.enqueue({ type: "text-start", id: TEXT_ID });
        hasText = true;
        controller.enqueue({ type: "text-delta", id: TEXT_ID, delta: text });
      }
      if (event === "done") {
        controller.enqueue({ type: "text-end", id: TEXT_ID });
        controller.enqueue({
          type: "finish",
          messageMetadata: { isVerified: true },
        });
      }
      if (event === "rejected") {
        // Deletes the text already sent: its citations are not real.
        controller.enqueue({ type: "reset-step" });
        controller.enqueue({
          type: "finish",
          messageMetadata: { isVerified: false },
        });
      }
    },
  });
}
