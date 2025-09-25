const express = require('express');
const { PrismaClient } = require('@prisma/client');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();
const prisma = new PrismaClient();

// POST /api/tasks - Create a new task
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { title, projectId } = req.body;
    if (!title || !projectId) {
      return res.status(400).json({ message: 'Title and projectId are required.' });
    }

    // Verify the project exists and belongs to the user
    const project = await prisma.project.findUnique({ where: { id: projectId } });
    if (!project || project.userId !== req.userId) {
      return res.status(404).json({ message: 'Project not found or you do not have permission.' });
    }

    const newTask = await prisma.task.create({
      data: { title, projectId },
    });
    res.status(201).json(newTask);
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong.', error: error.message });
  }
});

// PATCH /api/tasks/:taskId - Update a task's status
router.patch('/:taskId', authMiddleware, async (req, res) => {
  try {
    const { taskId } = req.params;
    const { status } = req.body; // Expecting "TODO", "IN_PROGRESS", or "DONE"

    // Verify the task exists and the user owns it
    const task = await prisma.task.findUnique({
      where: { id: taskId },
      include: { project: true }, // Include project to check for ownership
    });

    if (!task || task.project.userId !== req.userId) {
      return res.status(404).json({ message: 'Task not found or you do not have permission.' });
    }

    const updatedTask = await prisma.task.update({
      where: { id: taskId },
      data: { status },
    });
    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong.', error: error.message });
  }
});

module.exports = router;