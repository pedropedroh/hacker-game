import contacts from "../../content/chats/contacts.json";
import { conversations } from "../../content/chats/conversations";

const publicContacts = contacts.map((contact) => ({
  ...contact,
  avatar: import.meta.env.BASE_URL + contact.avatar.replace(/^\//, ""),
}));

export function getContacts() {
  return publicContacts;
}

export function getConversations() {
  return conversations;
}
