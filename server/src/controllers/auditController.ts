import { Request, Response } from 'express';
import AuditLog from '../models/AuditLog';

export const getAuditLogs = async (req: Request, res: Response) => {
    try {
        const { entityType, action, userId } = req.query;
        const query: any = {};

        if (entityType) query.entityType = entityType;
        if (action) query.action = action;
        if (userId) query.actor = userId;

        const logs = await AuditLog.find(query)
            .populate('actor', 'name email role')
            .sort({ timestamp: -1 })
            .limit(100); // Limit to last 100 logs for performance

        res.json(logs);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};
