import express from 'express';
import { getMenu, createMenuItem } from '../controllers/menuController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getMenu);
router.post('/', protect, createMenuItem); // Protect for admin use

export default router;
