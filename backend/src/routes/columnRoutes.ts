import { Router } from 'express';
import { createColumnHandler } from '../controllers/columnController';

const router = Router();

router.post('/', createColumnHandler);

export default router;


