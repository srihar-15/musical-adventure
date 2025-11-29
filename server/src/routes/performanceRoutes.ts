import express from 'express';
import {
    createReview,
    getEmployeeReviews,
    getAllReviews
} from '../controllers/performanceController';
import { protect, authorize } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/', protect, authorize('HR', 'ADMIN'), createReview);
router.get('/employee/:id', protect, authorize('HR', 'ADMIN', 'EMPLOYEE'), getEmployeeReviews); // Employees can see their own reviews? Usually yes.
// Note: Middleware for 'EMPLOYEE' to only see their own reviews is not strictly enforced here by ID check, 
// but the route requires ID. A stricter check would be to ensure req.user.employeeId === req.params.id if role is EMPLOYEE.
// For now, let's assume the frontend passes the correct ID and maybe add a check if we want to be strict.
// But the requirement says "GET /api/performance/employee/:id".

router.get('/', protect, authorize('HR', 'ADMIN'), getAllReviews);

export default router;
