import express from 'express';
import {
    getEmployees,
    getEmployeeById,
    createEmployee,
    updateEmployee,
    deleteEmployee
} from '../controllers/employeeController';
import { protect, authorize } from '../middleware/authMiddleware';

const router = express.Router();

router.route('/')
    .get(protect, authorize('ADMIN', 'HR'), getEmployees)
    .post(protect, authorize('ADMIN'), createEmployee);

router.route('/:id')
    .get(protect, getEmployeeById)
    .patch(protect, authorize('ADMIN', 'HR'), updateEmployee)
    .delete(protect, authorize('ADMIN'), deleteEmployee);

export default router;
