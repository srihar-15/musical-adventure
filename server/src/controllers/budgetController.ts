import { Request, Response } from 'express';
import DepartmentBudget from '../models/Department';

export const updateBudget = async (req: Request, res: Response) => {
    try {
        const updated = await DepartmentBudget.findOneAndUpdate(
            { department: req.params.department },
            req.body,
            { new: true, upsert: true }
        );
        if (!updated) return res.status(404).json({ message: 'Budget not found' }); // Should not happen with upsert
        res.json({ ...updated.toObject(), id: updated._id.toString() });
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
};
