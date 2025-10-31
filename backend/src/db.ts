import { Pool } from 'pg';

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL is not set');
}

export const pool = new Pool({ connectionString });

export async function query<T = unknown>(text: string, params?: unknown[]): Promise<{ rows: T[] }> {
  const result: any = await (pool as any).query(text as any, params as any);
  return { rows: (result?.rows ?? []) as T[] };
}

export async function initDb(): Promise<void> {
  // Create tables if not exist
  await pool.query(`
    CREATE TABLE IF NOT EXISTS boards (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS columns (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      board_id INTEGER NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS tasks (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT,
      assignee_name TEXT,
      start_date DATE,
      end_date DATE,
      status TEXT NOT NULL DEFAULT 'todo',
      board_id INTEGER,
      column_id INTEGER,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
  `);

  // Add foreign keys if missing
  await pool.query(`
    DO $$ BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'columns_board_id_fkey'
      ) THEN
        ALTER TABLE columns
          ADD CONSTRAINT columns_board_id_fkey
          FOREIGN KEY (board_id) REFERENCES boards(id) ON DELETE CASCADE;
      END IF;
    END $$;

    DO $$ BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'tasks_board_id_fkey'
      ) THEN
        ALTER TABLE tasks
          ADD CONSTRAINT tasks_board_id_fkey
          FOREIGN KEY (board_id) REFERENCES boards(id) ON DELETE SET NULL;
      END IF;
    END $$;

    DO $$ BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'tasks_column_id_fkey'
      ) THEN
        ALTER TABLE tasks
          ADD CONSTRAINT tasks_column_id_fkey
          FOREIGN KEY (column_id) REFERENCES columns(id) ON DELETE SET NULL;
      END IF;
    END $$;
  `);

  // Helpful indexes
  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_columns_board_id ON columns(board_id);
    CREATE INDEX IF NOT EXISTS idx_tasks_board_id ON tasks(board_id);
    CREATE INDEX IF NOT EXISTS idx_tasks_column_id ON tasks(column_id);
  `);
}


