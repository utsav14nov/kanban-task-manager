import type { Request, Response, NextFunction } from 'express';
import { createColumn } from '../models/columnModel';

export async function createColumnHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const { name, board_id } = req.body as { name?: string; board_id?: number };
    if (!name) return res.status(400).json({ error: 'name is required' });
    if (board_id === undefined || board_id === null) {
      return res.status(400).json({ error: 'board_id is required' });
    }
    const col = await createColumn(name, Number(board_id));
    res.status(201).json(col);
  } catch (err) {
    next(err);
  }
}


