import { Router } from 'express';
import taskRoutes from './taskRoutes';
import boardRoutes from './boardRoutes';
import columnRoutes from './columnRoutes';

const router = Router();

router.use('/tasks', taskRoutes);
router.use('/boards', boardRoutes);
router.use('/columns', columnRoutes);

export default router;


