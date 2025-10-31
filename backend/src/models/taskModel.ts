import { query } from '../db';

export type Task = {
  id: number;
  name: string;
  description: string | null;
  assignee_name: string | null;
  start_date: string | null;
  end_date: string | null;
  status: string;
  board_id: number | null;
  column_id: number | null;
  created_at: string;
};

export async function getAllTasks(): Promise<Task[]> {
  const { rows } = await query<Task>('SELECT * FROM tasks ORDER BY id DESC');
  return rows;
}

export async function getTaskById(id: number): Promise<Task | null> {
  const { rows } = await query<Task>('SELECT * FROM tasks WHERE id = $1', [id]);
  return rows[0] ?? null;
}

export type CreateTaskInput = Omit<Task, 'id' | 'created_at'>;

export async function createTask(input: Partial<CreateTaskInput>): Promise<Task> {
  const {
    name,
    description = null,
    assignee_name = null,
    start_date = null,
    end_date = null,
    status = 'todo',
    board_id = null,
    column_id = null,
  } = input;
  const { rows } = await query<Task>(
    `INSERT INTO tasks (name, description, assignee_name, start_date, end_date, status, board_id, column_id)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING *`,
    [name, description, assignee_name, start_date, end_date, status, board_id, column_id]
  );
  return rows[0];
}

export type UpdateTaskInput = Partial<CreateTaskInput>;

export async function updateTask(id: number, input: UpdateTaskInput): Promise<Task | null> {
  const {
    name = null,
    description = null,
    assignee_name = null,
    start_date = null,
    end_date = null,
    status = null,
    board_id = null,
    column_id = null,
  } = input;
  const { rows } = await query<Task>(
    `UPDATE tasks
     SET name = COALESCE($1, name),
         description = COALESCE($2, description),
         assignee_name = COALESCE($3, assignee_name),
         start_date = COALESCE($4, start_date),
         end_date = COALESCE($5, end_date),
         status = COALESCE($6, status),
         board_id = COALESCE($7, board_id),
         column_id = COALESCE($8, column_id)
     WHERE id = $9
     RETURNING *`,
    [name, description, assignee_name, start_date, end_date, status, board_id, column_id, id]
  );
  return rows[0] ?? null;
}

export async function deleteTask(id: number): Promise<boolean> {
  const { rows } = await query<Task>('DELETE FROM tasks WHERE id = $1 RETURNING *', [id]);
  return rows.length > 0;
}


