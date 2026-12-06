export type MessageType = "text" | "image" | "file" | "audio" | "system" | "link";

export interface Contact {
  id: string;
  name: string;
  avatar: string;
  avatarDescription?: string;
}

export interface Message {
  id: string;
  senderId: string;
  type: MessageType;
  text: string;
  timestamp: string;
  checks?: 1 | 2;
}

export interface ConversationPreview {
  conversation: Conversation;
  contact: Contact;
}

export interface Conversation {
  id: string;
  participantIds: string[];
  messages: Message[];
}
