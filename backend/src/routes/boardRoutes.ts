import { Router } from 'express';
import { createBoardHandler, getBoardByIdHandler, listBoardsHandler } from '../controllers/boardController';

const router = Router();

router.get('/', listBoardsHandler);
router.post('/', createBoardHandler);
router.get('/:id', getBoardByIdHandler);

export default router;


