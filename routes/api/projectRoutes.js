import express from 'express';
import Project from '../../models/Project.js';
import { authMiddleware } from '../../utils/auth.js';


const router = express.Router();

// all routes in this file needs a logged in user
router.use(authMiddleware);

// GET /api/projects, will return only the logged in user's projects
router.get('/', async (req, res) => {
  const projects = await Project.find({ user: req.user._id });
  res.json(projects);
});

// POST /api/projects
router.post('/', async (req, res) => {
  const { name, description } = req.body;
  const project = await Project.create({ name, description, user: req.user._id });
  res.status(201).json(project);
});



export default router;