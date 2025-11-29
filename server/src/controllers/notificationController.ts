import { Request, Response } from 'express';
import Notification from '../models/Notification';

interface AuthRequest extends Request {
    user?: {
        id: string;
        role: string;
    };
}

export const getMyNotifications = async (req: AuthRequest, res: Response) => {
    try {
        const notifications = await Notification.find({ recipient: req.user!.id })
            .sort({ createdAt: -1 });
        res.json(notifications);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};

export const markAsRead = async (req: AuthRequest, res: Response) => {
    try {
        const notification = await Notification.findById(req.params.id);

        if (!notification) {
            return res.status(404).json({ message: 'Notification not found' });
        }

        if (notification.recipient.toString() !== req.user!.id) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        notification.isRead = true;
        await notification.save();

        res.json(notification);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};
