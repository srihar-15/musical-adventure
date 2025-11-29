import express from 'express';
import {
    createLeave,
    getLeaves,
    getMyLeaves,
    approveLeave,
    rejectLeave
} from '../controllers/leaveController';
import { protect, authorize } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/', protect, createLeave);
router.get('/', protect, authorize('HR', 'ADMIN'), getLeaves);
router.get('/my', protect, getMyLeaves);

// Approval routes
// Both HR and Admin can approve L1. Admin only for L2.
// The controller handles the logic of state transition.
router.patch('/:id/approve', protect, authorize('HR', 'ADMIN'), approveLeave);
router.patch('/:id/reject', protect, authorize('HR', 'ADMIN'), rejectLeave);

export default router;
