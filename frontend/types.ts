
export interface Task {
  id?: number;
  title: string;
  description: string;
  status: string;
  assignee?: string;
  startDate?: string;
  endDate?: string;
}

export interface Column {
  name: string;
  tasks: Task[];
}

export interface Board {
  name:string;
  columns: Column[];
}