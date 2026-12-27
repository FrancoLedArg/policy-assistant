import type { ChatMessage } from "@/lib/chat-message";

export function getMessageText(message: ChatMessage) {
  return message.parts
    .map((part) => (part.type === "text" ? part.text : ""))
    .join("");
}
