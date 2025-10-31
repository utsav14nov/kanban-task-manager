import { query } from '../db';

export type Board = {
  id: number;
  name: string;
  created_at: string;
};

export async function createBoard(name: string): Promise<Board> {
  const { rows } = await query<Board>(
    'INSERT INTO boards (name) VALUES ($1) RETURNING *',
    [name]
  );
  return rows[0];
}

export type FullBoard = {
  id: number;
  name: string;
  columns: Array<{
    id: number;
    name: string;
    tasks: Array<{
      id: number;
      title: string;
      description: string | null;
      status: string;
      assignee: string | null;
      startDate: string | null;
      endDate: string | null;
      boardId: number;
      columnId: number;
    }>;
  }>;
};

export async function getFullBoardById(boardId: number): Promise<FullBoard | null> {
  const boardRes = await query<Board>('SELECT * FROM boards WHERE id = $1', [boardId]);
  const board = boardRes.rows[0];
  if (!board) return null;

  const columnsRes = await query<{ id: number; name: string }>(
    'SELECT id, name FROM columns WHERE board_id = $1 ORDER BY id ASC',
    [boardId]
  );

  const tasksRes = await query<{
    id: number;
    name: string;
    description: string | null;
    status: string;
    assignee_name: string | null;
    start_date: string | null;
    end_date: string | null;
    board_id: number;
    column_id: number;
  }>(
    'SELECT * FROM tasks WHERE board_id = $1 ORDER BY id ASC',
    [boardId]
  );

  const columnIdToTasks = new Map<number, FullBoard['columns'][number]['tasks']>();
  for (const c of columnsRes.rows) {
    columnIdToTasks.set(c.id, []);
  }

  for (const t of tasksRes.rows) {
    const list = columnIdToTasks.get(t.column_id);
    if (!list) continue;
    list.push({
      id: t.id,
      title: t.name,
      description: t.description,
      status: t.status,
      assignee: t.assignee_name,
      startDate: t.start_date,
      endDate: t.end_date,
      boardId: t.board_id,
      columnId: t.column_id,
    });
  }

  const columns = columnsRes.rows.map((c) => ({
    id: c.id,
    name: c.name,
    tasks: columnIdToTasks.get(c.id) ?? [],
  }));

  return {
    id: board.id,
    name: board.name,
    columns,
  };
}

export async function getAllFullBoards(): Promise<FullBoard[]> {
  const boardsRes = await query<Board>('SELECT * FROM boards ORDER BY id ASC');
  const boards = boardsRes.rows;
  if (boards.length === 0) return [];

  const boardIds = boards.map((b) => b.id);

  const columnsRes = await query<{ id: number; name: string; board_id: number }>(
    'SELECT id, name, board_id FROM columns WHERE board_id = ANY($1) ORDER BY id ASC',
    [boardIds]
  );

  const tasksRes = await query<{
    id: number;
    name: string;
    description: string | null;
    status: string;
    assignee_name: string | null;
    start_date: string | null;
    end_date: string | null;
    board_id: number;
    column_id: number;
  }>(
    'SELECT * FROM tasks WHERE board_id = ANY($1) ORDER BY id ASC',
    [boardIds]
  );

  const columnIdToTasks = new Map<number, FullBoard['columns'][number]['tasks']>();
  for (const t of tasksRes.rows) {
    if (!columnIdToTasks.has(t.column_id)) columnIdToTasks.set(t.column_id, []);
    columnIdToTasks.get(t.column_id)!.push({
      id: t.id,
      title: t.name,
      description: t.description,
      status: t.status,
      assignee: t.assignee_name,
      startDate: t.start_date,
      endDate: t.end_date,
      boardId: t.board_id,
      columnId: t.column_id,
    });
  }

  const boardIdToColumns = new Map<number, FullBoard['columns']>();
  for (const c of columnsRes.rows) {
    if (!boardIdToColumns.has(c.board_id)) boardIdToColumns.set(c.board_id, []);
    boardIdToColumns.get(c.board_id)!.push({
      id: c.id,
      name: c.name,
      tasks: columnIdToTasks.get(c.id) ?? [],
    });
  }

  return boards.map((b) => ({
    id: b.id,
    name: b.name,
    columns: boardIdToColumns.get(b.id) ?? [],
  }));
}


