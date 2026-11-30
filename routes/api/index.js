import { Router } from 'express';
import userRoutes from './userRoutes.js';
import projectRoutes from './projectRoutes.js';

const router = Router();

// /api/users
router.use('/users', userRoutes);

// /api/projects
router.use('/projects', projectRoutes);

export default router;