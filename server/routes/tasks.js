const express = require('express');
const Task = require('../models/Task');

const router = express.Router();

// GET /api/tasks?project=Default%20Project
router.get('/', async (req, res) => {
  try {
    const project = req.query.project || 'Default Project';
    const tasks = await Task.find({ project }).sort({ createdAt: 1 });
    res.json(tasks);
  } catch (err) {
    console.error('Error fetching tasks:', err);
    res.status(500).json({ message: 'Error fetching tasks' });
  }
});

// POST /api/tasks
router.post('/', async (req, res) => {
  try {
    const task = new Task(req.body);
    const saved = await task.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error('Error creating task:', err);
    res.status(400).json({ message: 'Error creating task' });
  }
});

// PATCH /api/tasks/:id
router.patch('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Task.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.json(updated);
  } catch (err) {
    console.error('Error updating task:', err);
    res.status(400).json({ message: 'Error updating task' });
  }
});

// DELETE /api/tasks/:id
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Task.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.json({ message: 'Task deleted' });
  } catch (err) {
    console.error('Error deleting task:', err);
    res.status(400).json({ message: 'Error deleting task' });
  }
});

module.exports = router;