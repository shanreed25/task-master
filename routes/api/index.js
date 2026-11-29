import { Router } from 'express';
import userRoutes from './userRoutes.js';

const router = Router();

// /api/users
router.use('/users', userRoutes);

export default router;