import express from 'express';

import {
    getNotes,
    createNote,
    updateNote,
    deleteNote
} from '../controllers/notesController.js';

import { authenticateToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', authenticateToken, getNotes);
router.post('/', authenticateToken, createNote);
router.put('/:id', authenticateToken, updateNote);
router.delete('/:id', authenticateToken, deleteNote);

export default router;
