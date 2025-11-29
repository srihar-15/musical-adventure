import express from 'express';
import { updateBudget } from '../controllers/budgetController';

const router = express.Router();

router.put('/:department', updateBudget);

export default router;
