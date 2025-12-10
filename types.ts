
export type MessageSender = 'user' | 'bot';

export interface Message {
  id: string;
  text: string;
  sender: MessageSender;
}
