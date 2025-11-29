import { Request, Response } from 'express';
import PerformanceReview from '../models/PerformanceReview';
import AuditLog from '../models/AuditLog';

interface AuthRequest extends Request {
    user?: {
        id: string;
        role: string;
    };
}

export const createReview = async (req: AuthRequest, res: Response) => {
    try {
        const { employeeId, rating, comments, period } = req.body;
        const reviewerId = req.user!.id;

        const review = await PerformanceReview.create({
            employee: employeeId,
            reviewer: reviewerId,
            rating,
            comments,
            period
        });

        // Audit Log
        await AuditLog.create({
            actor: reviewerId,
            actorRole: req.user!.role,
            action: 'CREATE_PERFORMANCE_REVIEW',
            entityType: 'PerformanceReview',
            entityId: review._id,
            metadata: { rating, period }
        });

        res.status(201).json(review);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};

export const getEmployeeReviews = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const reviews = await PerformanceReview.find({ employee: id })
            .populate('reviewer', 'name email')
            .sort({ createdAt: -1 });
        res.json(reviews);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};

export const getAllReviews = async (req: Request, res: Response) => {
    try {
        const reviews = await PerformanceReview.find()
            .populate('employee', 'name department')
            .populate('reviewer', 'name')
            .sort({ createdAt: -1 });
        res.json(reviews);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};
