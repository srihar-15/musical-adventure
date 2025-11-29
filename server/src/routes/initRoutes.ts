import express from 'express';
import { getInitData } from '../controllers/initController';

const router = express.Router();

router.get('/', getInitData);

export default router;
