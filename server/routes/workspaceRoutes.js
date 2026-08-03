import express from 'express';
import { getWorkspaces, createWorkspace } from '../controllers/workspaceController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);
router.route('/').get(getWorkspaces).post(createWorkspace);

export default router;
