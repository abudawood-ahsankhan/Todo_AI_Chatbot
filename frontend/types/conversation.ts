import { Message } from './message';
import { Task } from './task';

export interface ConversationState {
  id?: number;
  messages: Message[];
  tasks: Task[];
  loading: boolean;
  error?: string;
}