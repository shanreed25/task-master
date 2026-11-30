import { Router } from 'express';
import userRoutes from './userRoutes.js';
import projectRoutes from './projectRoutes.js';
import taskRoutes from './taskRoutes.js';

const router = Router();

// /api/users
router.use('/users', userRoutes);

// /api/projects
router.use('/projects', projectRoutes);

// /api
router.use('/', taskRoutes);

export default router;