import express from 'express';
import { addBook } from '../controller/book.controller.js';
import { verifyAdmin } from '../middleware/verify.token.js';

const router = express.Router();

// Admin can add a book
router.post('/add', verifyAdmin, addBook);

export default router;
