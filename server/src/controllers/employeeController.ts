import { Request, Response } from 'express';
import Employee from '../models/Employee';
import User from '../models/User';
import bcrypt from 'bcryptjs';
import AuditLog from '../models/AuditLog';

// Extend Request to include user
interface AuthRequest extends Request {
    user?: {
        id: string;
        role: string;
    };
}

export const getEmployees = async (req: AuthRequest, res: Response) => {
    try {
        const employees = await Employee.find().populate('userId', 'email role');
        res.json(employees);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};

export const getEmployeeById = async (req: Request, res: Response) => {
    try {
        const employee = await Employee.findById(req.params.id).populate('userId', 'email role');
        if (employee) {
            res.json(employee);
        } else {
            res.status(404).json({ message: 'Employee not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};

export const createEmployee = async (req: AuthRequest, res: Response) => {
    const { name, email, password, role, department, designation, salary, dateOfJoining } = req.body;

    try {
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        const user = await User.create({
            email,
            passwordHash,
            role
        });

        const employee = await Employee.create({
            userId: user._id,
            name,
            department,
            designation,
            salary,
            dateOfJoining
        });

        user.employeeId = employee._id;
        await user.save();

        // Audit Log
        if (req.user) {
            await AuditLog.create({
                actor: req.user.id,
                actorRole: req.user.role,
                action: 'CREATE_EMPLOYEE',
                entityType: 'Employee',
                entityId: employee._id,
                metadata: { name: employee.name, email: user.email }
            });
        }

        res.status(201).json(employee);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};

export const updateEmployee = async (req: AuthRequest, res: Response) => {
    try {
        const employee = await Employee.findById(req.params.id);

        if (employee) {
            employee.name = req.body.name || employee.name;
            employee.department = req.body.department || employee.department;
            employee.designation = req.body.designation || employee.designation;
            employee.salary = req.body.salary || employee.salary;
            employee.status = req.body.status || employee.status;

            const updatedEmployee = await employee.save();

            // Audit Log
            if (req.user) {
                await AuditLog.create({
                    actor: req.user.id,
                    actorRole: req.user.role,
                    action: 'UPDATE_EMPLOYEE',
                    entityType: 'Employee',
                    entityId: employee._id,
                    metadata: req.body
                });
            }

            res.json(updatedEmployee);
        } else {
            res.status(404).json({ message: 'Employee not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};

export const deleteEmployee = async (req: AuthRequest, res: Response) => {
    try {
        const employee = await Employee.findById(req.params.id);

        if (employee) {
            await User.findByIdAndDelete(employee.userId);
            await employee.deleteOne();

            // Audit Log
            if (req.user) {
                await AuditLog.create({
                    actor: req.user.id,
                    actorRole: req.user.role,
                    action: 'DELETE_EMPLOYEE',
                    entityType: 'Employee',
                    entityId: req.params.id
                });
            }

            res.json({ message: 'Employee removed' });
        } else {
            res.status(404).json({ message: 'Employee not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};
