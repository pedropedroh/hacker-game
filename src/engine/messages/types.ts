export type MessageType = "text" | "image" | "file" | "audio" | "system";

export interface Contact {
  id: string;
  name: string;
  avatar: string;
}

export interface Message {
  id: string;
  senderId: string;
  type: MessageType;
  text: string;
  timestamp: string;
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
