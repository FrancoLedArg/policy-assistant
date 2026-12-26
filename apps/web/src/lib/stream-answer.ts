import { EventSourceParserStream } from "eventsource-parser/stream";
import * as z from "zod";

const answerDeltaSchema = z.object({ text: z.string() });

/** The API finished the answer but could not verify its citations. */
export class UnverifiedAnswerError extends Error {}

/** Asks a question and yields the answer text as the API generates it. */
export async function* streamAnswer(question: string): AsyncGenerator<string> {
  const response = await fetch("/api/answers", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question }),
  });

  if (!response.ok || !response.body) {
    throw new Error(`Answer request failed with status ${response.status}`);
  }

  // Safari can't iterate a ReadableStream with `for await`.
  const events = response.body
    .pipeThrough(new TextDecoderStream())
    .pipeThrough(new EventSourceParserStream())
    .getReader();

  try {
    while (true) {
      const { done, value: event } = await events.read();
      if (done) throw new Error("Answer stream ended before it was complete");
      if (event.event === "done") return;
      if (event.event === "rejected") throw new UnverifiedAnswerError();
      if (event.event === "delta") {
        yield answerDeltaSchema.parse(JSON.parse(event.data)).text;
      }
    }
  } finally {
    await events.cancel();
  }
}
