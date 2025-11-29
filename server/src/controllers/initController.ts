import { Request, Response } from 'express';
import Employee from '../models/Employee';
import LeaveRequest from '../models/Leave';
import AuditLog from '../models/AuditLog';
import PerformanceReview from '../models/PerformanceReview';
import AttendanceRecord from '../models/Attendance';
import DepartmentBudget from '../models/Department';
import Notification from '../models/Notification';

export const getInitData = async (req: Request, res: Response) => {
    try {
        const [employees, leaves, logs, reviews, attendance, budgets, notifications] = await Promise.all([
            Employee.find(),
            LeaveRequest.find().sort({ startDate: -1 }),
            AuditLog.find().sort({ timestamp: -1 }),
            PerformanceReview.find().sort({ date: -1 }),
            AttendanceRecord.find().sort({ date: -1 }),
            DepartmentBudget.find(),
            Notification.find().sort({ timestamp: -1 })
        ]);

        const mapId = (items: any[]) => items.map(item => ({ ...item._doc, id: item._id.toString() }));

        res.json({
            employees: mapId(employees),
            leaves: mapId(leaves),
            logs: mapId(logs),
            reviews: mapId(reviews),
            attendance: mapId(attendance),
            budgets: mapId(budgets),
            notifications: mapId(notifications)
        });
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};
