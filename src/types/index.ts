export type TaskStatus = "todo" | "inProgress" | "done";

export interface Column {
  id: TaskStatus;
  title: string;
  taskIds: string[];
}
export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  user_id: string;
}
