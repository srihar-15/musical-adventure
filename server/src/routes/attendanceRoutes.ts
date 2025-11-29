import express from 'express';
import {
    checkIn,
    checkOut,
    getMyAttendance,
    getEmployeeAttendance,
    getAllAttendance
} from '../controllers/attendanceController';
import { protect, authorize } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/checkin', protect, checkIn);
router.post('/checkout', protect, checkOut);
router.get('/my', protect, getMyAttendance);
router.get('/employee/:id', protect, authorize('HR', 'ADMIN'), getEmployeeAttendance);
router.get('/', protect, authorize('HR', 'ADMIN'), getAllAttendance);

export default router;
