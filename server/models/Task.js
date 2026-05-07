const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ['todo', 'in-progress', 'done'],
      default: 'todo',
      index: true,
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium',
    },
    assignee: {
      type: String, // later can be a User reference
      trim: true,
    },
    dueDate: {
      type: Date,
    },
    project: {
      type: String, // later we can convert to Project ObjectId
      default: 'Default Project',
      index: true,
    },
  },
  {
    timestamps: true, // createdAt, updatedAt for analytics and Gantt
  }
);

const Task = mongoose.model('Task', taskSchema);

module.exports = Task;