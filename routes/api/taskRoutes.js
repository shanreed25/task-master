import express from 'express';
import Task from '../../models/Task.js';
import Project from "../../models/Project.js";
import { authMiddleware } from '../../utils/auth.js';

const router = express.Router();

// all routes in this file needs a logged in user
router.use(authMiddleware);

// GET /api/projects/:projectId/tasks
// Lists all tasks in a project, after checking that the user owns that project.
router.get('/projects/:projectId/tasks', async (req, res) => {
  const project = await Project.findById(req.params.projectId);

    if (!project) {
    res.status(404).json({ message: "Project not found" });
    return;
  }

  if (project.user.toString() !== req.user._id) {
    res
      .status(403)
      .json({ message: "You do not have permission to access this project" });
    return;
  }

  const tasks = await Task.find({ project: project._id });
  res.json(tasks);
});


// POST /api/projects/:projectId/tasks
router.post('/projects/:projectId/tasks', async (req, res) => {
    const project = await Project.findById(req.params.projectId);

    if (!project) {
    res.status(404).json({ message: "Project not found" });
    return;
  }

  if (project.user.toString() !== req.user._id) {
    res
      .status(403)
      .json({ message: "You do not have permission to access this project" });
    return;
  }

  const { title, description, status } = req.body;
  const task = await Task.create({ title, description, status, project: project._id });

  res.status(201).json(task);
});


export default router;