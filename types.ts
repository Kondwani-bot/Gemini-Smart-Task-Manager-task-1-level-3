
export interface Subtask {
  id: number;
  title: string;
  completed: boolean;
}

export interface Task {
  id: number;
  title: string;
  dueDate: string | null;
  completed: boolean;
  subtasks: Subtask[];
}

export interface ParsedTask {
  title: string;
  dueDate: string | null;
  subtasks: string[];
}
