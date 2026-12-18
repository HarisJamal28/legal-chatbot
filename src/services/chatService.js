// Real chat API: GET /chats, DELETE /chats/:id, and POST /ask (streamed plain text).
import { postStream, request } from "../lib/api";

export const makeTitle = (text) => {
  const t = text.replace(/\s+/g, " ").trim();
  return t.length > 42 ? t.slice(0, 42).trimEnd() + "…" : t;
};

// API chat -> the shape the UI uses.
function toConversation(chat) {
  const created = Date.parse(chat.timestamp) || Date.now();
  const messages = (chat.messages ?? []).map((m, i) => ({
    id: `${chat.id}-${i}`,
    role: m.sender === "assistant" ? "bot" : "user",
    text: m.text,
    createdAt: Number(m.id) || created, // the API uses Date.now() as the message id
  }));
  const firstQuestion = messages.find((m) => m.role === "user");
  return {
    id: chat.id,
    title: firstQuestion ? makeTitle(firstQuestion.text) : "New conversation",
    createdAt: created,
    updatedAt: messages.length ? messages[messages.length - 1].createdAt : created,
    messages,
  };
}

export async function fetchConversations() {
  return (await request("/chats")).map(toConversation);
}

export const removeConversation = (id) => request(`/chats/${encodeURIComponent(id)}`, { method: "DELETE" });

// The backend sets an X-Notice header when it answered without searching the law database.
export const NOTICE_TEXT = {
  "law-quota": "Our law-database search has reached its daily limit, so this answer doesn't draw on the stored law texts and may be less precise. Please double-check important details.",
  "law-unavailable": "The law database couldn't be searched just now, so this answer doesn't draw on the stored law texts and may be less precise. Please double-check important details.",
};

// Omit chatId to start a new chat: the API creates it and returns its id in the X-Chat-Id header.
export function askStream({ question, chatId, signal, onChatId, onNotice, onText }) {
  return postStream("/ask", chatId ? { question, chat_id: chatId } : { question }, {
    signal,
    onText,
    onHeaders: (h) => { onChatId?.(h.get("X-Chat-Id")); onNotice?.(h.get("X-Notice")); },
  });
}
