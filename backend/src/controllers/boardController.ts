import type { Request, Response, NextFunction } from 'express';
import { createBoard, getFullBoardById, getAllFullBoards } from '../models/boardModel';

export async function createBoardHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const { name } = req.body as { name?: string };
    if (!name) return res.status(400).json({ error: 'name is required' });
    const board = await createBoard(name);
    res.status(201).json(board);
  } catch (err) {
    next(err);
  }
}

export async function getBoardByIdHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const board = await getFullBoardById(id);
    if (!board) return res.status(404).json({ error: 'Not found' });
    res.json(board);
  } catch (err) {
    next(err);
  }
}

export async function listBoardsHandler(_req: Request, res: Response, next: NextFunction) {
  try {
    const boards = await getAllFullBoards();
    res.json(boards);
  } catch (err) {
    next(err);
  }
}


