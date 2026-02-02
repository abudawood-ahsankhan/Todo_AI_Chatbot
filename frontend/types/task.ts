export interface Task {
  id: string;
  title: string;
  status: 'pending' | 'completed';
  createdAt: Date;
  completedAt?: Date;
  userId: string;
}