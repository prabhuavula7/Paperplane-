import express from 'express';
import { createNote, getAllnotes, getNotebyId, updateNote, deleteNote } from '../controllers/notesController.js';

const router = express.Router();

router.get('/', getAllnotes);
router.get('/:id', getNotebyId);
router.post('/', createNote );
router.put('/:id', updateNote);
router.delete('/:id', deleteNote);

export default router;

