import asyncHandler from 'express-async-handler';
import Workspace from '../models/Workspace.js';
import User from '../models/User.js';

export const getWorkspaces = asyncHandler(async (req, res) => {
  const workspaces = await Workspace.find({
    $or: [{ owner: req.user._id }, { 'members.user': req.user._id }],
  });

  res.json({ success: true, data: workspaces });
});

export const createWorkspace = asyncHandler(async (req, res) => {
  const { name } = req.body;
  const workspace = await Workspace.create({
    name,
    slug: name.toLowerCase().replace(/\s+/g, '-'),
    owner: req.user._id,
    members: [{ user: req.user._id, role: 'owner' }],
  });

  res.status(201).json({ success: true, data: workspace });
});
