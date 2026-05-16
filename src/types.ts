export interface Task {
  id: string;
  text: string;
  subtitle: string;
  tag: string;
  completed: boolean;
  priority: 'High' | 'Medium' | 'Low';
  estimatedPomodoros: number;
  status: 'Active' | 'Completed' | 'Review Pending' | 'Archived';
  createdAt: any; // Firestore Timestamp
  uid: string;
}
