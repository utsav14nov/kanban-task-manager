import type { Request, Response, NextFunction } from 'express';
import {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} from '../models/taskModel';

export async function listTasks(_req: Request, res: Response, next: NextFunction) {
  try {
    const tasks = await getAllTasks();
    res.json(tasks);
  } catch (err) {
    next(err);
  }
}

export async function getTask(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const task = await getTaskById(id);
    if (!task) return res.status(404).json({ error: 'Not found' });
    res.json(task);
  } catch (err) {
    next(err);
  }
}

export async function createTaskHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const { name, board_id, column_id } = req.body as { name?: string; board_id?: number; column_id?: number };
    if (!name) return res.status(400).json({ error: 'name is required' });
    if (column_id == null) return res.status(400).json({ error: 'column_id is required' });
    const created = await createTask(req.body);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
}

export async function updateTaskHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const { board_id, column_id } = req.body as { board_id?: number; column_id?: number };
    if (column_id == null) return res.status(400).json({ error: 'column_id is required' });
    const updated = await updateTask(id, req.body);
    if (!updated) return res.status(404).json({ error: 'Not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
}

export async function deleteTaskHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const ok = await deleteTask(id);
    if (!ok) return res.status(404).json({ error: 'Not found' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}


