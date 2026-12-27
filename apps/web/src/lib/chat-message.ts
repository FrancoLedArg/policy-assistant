import type { UIMessage } from "ai";

/** `isVerified` is missing until the API has checked the answer's citations. */
type ChatMetadata = { isVerified?: boolean };

/** A question or an answer, as `useChat` keeps them. */
export type ChatMessage = UIMessage<ChatMetadata>;
