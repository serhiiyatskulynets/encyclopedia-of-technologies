import express from 'express';

import {
    createRating,
    getTechnologyRating,
    getTopRatedTechnologies,
} from '../controllers/ratingController.js';

import { authenticateToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/top', getTopRatedTechnologies);
router.get('/:technologyId', getTechnologyRating);
router.post('/', authenticateToken, createRating);

export default router;
