import express from 'express'
import {login, register} from '../controller/auth.controller.js'

const router=express.Router()
// Register (Admin only)
router.post('/register', register);

// Login (Public)
router.post('/login', login);

// Change Password (Authenticated)
// router.post('/change-password', authMiddleware.isAuthenticated, changePassword);

// Get My User Info (Authenticated)
// router.get('/users/me', authMiddleware.isAuthenticated, getCurrentUser);

export default router;
