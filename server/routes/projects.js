const express = require('express');
const { PrismaClient } = require('@prisma/client');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();
const prisma = new PrismaClient();

// GET /api/projects - Get all projects for the logged-in user
router.get('/', authMiddleware, async (req, res) => {
  try {
    const projects = await prisma.project.findMany({
      where: {
        userId: req.userId, // Filter projects by the logged-in user's ID
      },
      include: {
        tasks: true, 
      },
    });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong.', error: error.message });
  }
});

// POST /api/projects - Create a new project
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ message: 'Project name is required.' });
    }

    const newProject = await prisma.project.create({
      data: {
        name,
        userId: req.userId, // Associate the project with the logged-in user
      },
    });
    res.status(201).json(newProject);
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong.', error: error.message });
  }
});

module.exports = router;