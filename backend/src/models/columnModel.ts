import { query } from '../db';

export type Column = {
  id: number;
  name: string;
  board_id: number;
  created_at: string;
};

export async function createColumn(name: string, board_id: number): Promise<Column> {
  const { rows } = await query<Column>(
    'INSERT INTO columns (name, board_id) VALUES ($1, $2) RETURNING *',
    [name, board_id]
  );
  return rows[0];
}


