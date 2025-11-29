import express from 'express';
import { getMyNotifications, markAsRead } from '../controllers/notificationController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/my', protect, getMyNotifications);
router.patch('/:id/read', protect, markAsRead);

export default router;
