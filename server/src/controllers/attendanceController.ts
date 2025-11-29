import { Request, Response } from 'express';
import Attendance from '../models/Attendance';
import Employee from '../models/Employee';
import User from '../models/User';
import AuditLog from '../models/AuditLog';

interface AuthRequest extends Request {
    user?: {
        id: string;
        role: string;
    };
}

export const checkIn = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user!.id;
        const user = await User.findById(userId);

        if (!user || !user.employeeId) {
            return res.status(404).json({ message: 'Employee record not found' });
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // Check if already checked in
        const existing = await Attendance.findOne({
            employee: user.employeeId,
            date: today
        });

        if (existing) {
            return res.status(400).json({ message: 'Already checked in for today' });
        }

        const now = new Date();
        // Simple logic: Late if after 9:30 AM
        const limit = new Date();
        limit.setHours(9, 30, 0, 0);
        const status = now > limit ? 'Late' : 'On-time';

        const attendance = await Attendance.create({
            employee: user.employeeId,
            date: today,
            checkIn: now,
            status
        });

        res.status(201).json(attendance);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};

export const checkOut = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user!.id;
        const user = await User.findById(userId);

        if (!user || !user.employeeId) {
            return res.status(404).json({ message: 'Employee record not found' });
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const attendance = await Attendance.findOne({
            employee: user.employeeId,
            date: today
        });

        if (!attendance) {
            return res.status(404).json({ message: 'No check-in record found for today' });
        }

        if (attendance.checkOut) {
            return res.status(400).json({ message: 'Already checked out' });
        }

        const now = new Date();
        attendance.checkOut = now;

        // Calculate total hours
        if (attendance.checkIn) {
            const diff = now.getTime() - attendance.checkIn.getTime();
            attendance.totalHours = parseFloat((diff / (1000 * 60 * 60)).toFixed(2));
        }

        await attendance.save();

        res.json(attendance);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};

export const getMyAttendance = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user!.id;
        const user = await User.findById(userId);

        if (!user || !user.employeeId) {
            return res.status(404).json({ message: 'Employee record not found' });
        }

        const attendance = await Attendance.find({ employee: user.employeeId })
            .sort({ date: -1 });

        res.json(attendance);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};

export const getEmployeeAttendance = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const attendance = await Attendance.find({ employee: id })
            .sort({ date: -1 });
        res.json(attendance);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};

export const getAllAttendance = async (req: Request, res: Response) => {
    try {
        const { date } = req.query;
        const query: any = {};

        if (date) {
            const d = new Date(date as string);
            d.setHours(0, 0, 0, 0);
            query.date = d;
        }

        const attendance = await Attendance.find(query)
            .populate('employee', 'name department')
            .sort({ date: -1 });

        res.json(attendance);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};
