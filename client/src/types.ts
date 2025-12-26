export type Priority = "HIGH" | "MEDIUM" | "LOW";

export type TaskStatus = "todo" | "in-progress" | "done" | "blocked";

export interface User {
  name: string;
}

export interface AuthState {
  isLoggedIn: boolean;
  user: User | null;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  priority: Priority;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  status: TaskStatus;
  assignee?: string;
  projectId: string;
}
