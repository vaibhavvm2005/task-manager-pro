import asyncHandler from 'express-async-handler';
import mongoose from 'mongoose';
import User from '../models/User.js';
import Workspace from '../models/Workspace.js';
import ApiError from '../utils/ApiError.js';
import generateToken from '../utils/generateToken.js';

// In-memory user store fallback for offline / local database disconnected environments
const memUsers = [];

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
export const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    throw new ApiError(400, 'Please provide name, email, and password');
  }

  // If MongoDB is connected, save directly to database
  if (mongoose.connection.readyState === 1) {
    const userExists = await User.findOne({ email });
    if (userExists) {
      throw new ApiError(400, 'User already exists');
    }

    const user = await User.create({ name, email, password });

    let defaultWorkspace;
    try {
      defaultWorkspace = await Workspace.create({
        name: `${name}'s Workspace`,
        slug: `${name.toLowerCase().replace(/[^a-z0-9]/g, '-')}-${Date.now()}`,
        owner: user._id,
        members: [{ user: user._id, role: 'owner' }],
      });
      user.currentWorkspace = defaultWorkspace._id;
      await user.save();
    } catch (wsErr) {
      console.warn('Workspace creation notice:', wsErr.message);
    }

    return res.status(201).json({
      success: true,
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role || 'member',
        token: generateToken(user._id),
        currentWorkspace: defaultWorkspace || { name: `${name}'s Workspace`, icon: '⚡' },
      },
    });
  }

  // Offline / Local database fallback
  const existingMemUser = memUsers.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (existingMemUser) {
    throw new ApiError(400, 'User already exists');
  }

  const userId = `user_${Date.now()}`;
  const newUser = {
    _id: userId,
    name,
    email,
    password,
    role: 'member',
    token: generateToken(userId),
    currentWorkspace: {
      _id: `ws_${Date.now()}`,
      name: `${name}'s Workspace`,
      icon: '⚡',
    },
  };

  memUsers.push(newUser);

  return res.status(201).json({
    success: true,
    data: newUser,
  });
});

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
export const authUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, 'Please provide email and password');
  }

  if (mongoose.connection.readyState === 1) {
    const user = await User.findOne({ email }).select('+password');
    if (user && (await user.matchPassword(password))) {
      let workspace = await Workspace.findById(user.currentWorkspace);
      if (!workspace) {
        workspace = await Workspace.findOne({ owner: user._id });
      }
      return res.json({
        success: true,
        data: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          avatar: user.avatar,
          token: generateToken(user._id),
          currentWorkspace: workspace || { name: `${user.name}'s Workspace`, icon: '⚡' },
        },
      });
    } else {
      throw new ApiError(401, 'Invalid email or password');
    }
  }

  // Memory fallback check
  const memUser = memUsers.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (memUser && memUser.password === password) {
    return res.json({
      success: true,
      data: memUser,
    });
  }

  throw new ApiError(401, 'Invalid email or password');
});

// @desc    Get user profile
// @route   GET /api/auth/me
// @access  Private
export const getUserProfile = asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    const user = await User.findById(req.user._id);
    if (user) {
      const workspace = await Workspace.findById(user.currentWorkspace);
      return res.json({
        success: true,
        data: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          avatar: user.avatar,
          currentWorkspace: workspace,
        },
      });
    }
  }

  return res.json({
    success: true,
    data: req.user,
  });
});
