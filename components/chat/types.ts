export type ChatMode = 'chat' | 'card';

export interface ChatMessage {
  id: string;
  role: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

export interface ChatState {
  messages: ChatMessage[];
  currentQuestion: string;
  isLoading: boolean;
  isComplete: boolean;
  sessionId: string;
  mode: ChatMode;
}
