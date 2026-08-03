import asyncHandler from 'express-async-handler';
import mongoose from 'mongoose';
import Task from '../models/Task.js';
import ApiError from '../utils/ApiError.js';
import { buildTaskFilter, buildTaskSort } from '../utils/apiFeatures.js';

let memTasks = [
  {
    _id: 't_demo_1',
    title: 'Design System Tokens & Glassmorphic UI',
    completed: false,
    status: 'in_progress',
    priority: 'high',
    category: 'Design',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: 't_demo_2',
    title: 'Implement JWT Auth & Workspace Isolation',
    completed: true,
    status: 'completed',
    priority: 'urgent',
    category: 'Engineering',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export const getTasks = asyncHandler(async (req, res) => {
  const { status, search, sort, page = 1, limit = 50 } = req.query;

  if (mongoose.connection.readyState === 1) {
    try {
      const filter = buildTaskFilter({ status, search });
      const sortOption = buildTaskSort(sort);

      const pageNum = Math.max(parseInt(page, 10) || 1, 1);
      const limitNum = Math.min(Math.max(parseInt(limit, 10) || 50, 1), 100);
      const skip = (pageNum - 1) * limitNum;

      const [tasks, total, totalAll, totalCompleted] = await Promise.all([
        Task.find(filter).sort(sortOption).skip(skip).limit(limitNum),
        Task.countDocuments(filter),
        Task.countDocuments({}),
        Task.countDocuments({ completed: true }),
      ]);

      return res.status(200).json({
        success: true,
        count: tasks.length,
        total,
        page: pageNum,
        totalPages: Math.ceil(total / limitNum) || 1,
        stats: {
          total: totalAll,
          completed: totalCompleted,
          pending: totalAll - totalCompleted,
        },
        data: tasks,
      });
    } catch (err) {
      console.warn('MongoDB query fallback:', err.message);
    }
  }

  // Fallback for memory store
  let filtered = [...memTasks];
  if (status && status !== 'all') {
    if (status === 'completed') filtered = filtered.filter((t) => t.completed);
    else if (status === 'pending') filtered = filtered.filter((t) => !t.completed);
  }
  if (search) {
    filtered = filtered.filter((t) => t.title.toLowerCase().includes(search.toLowerCase()));
  }

  const completedCount = memTasks.filter((t) => t.completed).length;

  res.status(200).json({
    success: true,
    count: filtered.length,
    total: filtered.length,
    page: 1,
    totalPages: 1,
    stats: {
      total: memTasks.length,
      completed: completedCount,
      pending: memTasks.length - completedCount,
    },
    data: filtered,
  });
});

export const getTask = asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    const task = await Task.findById(req.params.id);
    if (task) return res.status(200).json({ success: true, data: task });
  }

  const task = memTasks.find((t) => t._id === req.params.id);
  if (!task) throw new ApiError(404, 'Task not found');
  res.status(200).json({ success: true, data: task });
});

export const createTask = asyncHandler(async (req, res) => {
  const { title, completed, priority, category } = req.body;

  if (!title) throw new ApiError(400, 'Title is required');

  if (mongoose.connection.readyState === 1) {
    try {
      const task = await Task.create({ title, completed, priority, category });
      return res.status(201).json({ success: true, data: task });
    } catch (err) {
      console.warn('MongoDB task creation fallback:', err.message);
    }
  }

  const newTask = {
    _id: `t_${Date.now()}`,
    title,
    completed: Boolean(completed),
    status: completed ? 'completed' : 'todo',
    priority: priority || 'medium',
    category: category || 'General',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  memTasks.unshift(newTask);
  res.status(201).json({ success: true, data: newTask });
});

export const updateTask = asyncHandler(async (req, res) => {
  const { title, completed, priority, category, status } = req.body;

  if (mongoose.connection.readyState === 1) {
    try {
      const task = await Task.findById(req.params.id);
      if (task) {
        if (title !== undefined) task.title = title;
        if (completed !== undefined) task.completed = completed;
        if (priority !== undefined) task.priority = priority;
        if (category !== undefined) task.category = category;
        if (status !== undefined) task.status = status;
        const updatedTask = await task.save();
        return res.status(200).json({ success: true, data: updatedTask });
      }
    } catch (err) {
      console.warn('MongoDB update fallback:', err.message);
    }
  }

  const index = memTasks.findIndex((t) => t._id === req.params.id);
  if (index === -1) throw new ApiError(404, 'Task not found');

  if (title !== undefined) memTasks[index].title = title;
  if (completed !== undefined) memTasks[index].completed = completed;
  if (priority !== undefined) memTasks[index].priority = priority;
  if (category !== undefined) memTasks[index].category = category;
  if (status !== undefined) memTasks[index].status = status;
  memTasks[index].updatedAt = new Date();

  res.status(200).json({ success: true, data: memTasks[index] });
});

export const deleteTask = asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    try {
      const task = await Task.findById(req.params.id);
      if (task) {
        await task.deleteOne();
        return res.status(200).json({ success: true, data: { id: req.params.id } });
      }
    } catch (err) {
      console.warn('MongoDB delete fallback:', err.message);
    }
  }

  memTasks = memTasks.filter((t) => t._id !== req.params.id);
  res.status(200).json({ success: true, data: { id: req.params.id } });
});
