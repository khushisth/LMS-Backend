import express from 'express';
import { createDepartment, getAllDepartments,getDepartmentById,updateDepartment,deleteDepartment } from '../controller/department.controller.js';
import { verifyToken, verifyAdmin, verifyUser } from '../middleware/verify.token.js';
const router = express.Router();

router.post('/department',  createDepartment);
router.get('/departments',  getAllDepartments);
router.get('/department/:id', verifyUser, getDepartmentById);
router.put('/department/:id', verifyAdmin, updateDepartment);
router.delete('/department/:id', verifyAdmin, deleteDepartment);

export default router;