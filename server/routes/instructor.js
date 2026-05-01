import express from 'express';
import { createInstructor, getInstructors, getSuperAdminDashboard, updateInstructor, deleteInstructor } from '../controllers/instructor.js';
import isAuthenticated from '../middlewares/isAuthenticated.js';
import isSuperAdmin from '../middlewares/isSuperAdmin.js';

const router = express.Router();

// Apply authentication to all routes
router.use(isAuthenticated);

// Get superAdmin dashboard data
router.get('/admin/dashboard', isSuperAdmin, getSuperAdminDashboard);

// Get instructors (superAdmin can only see their own)
router.get('/instructor', getInstructors);

// Create instructor (only superAdmin)
router.post('/instructor', isSuperAdmin, createInstructor);

// Update instructor (only superAdmin)
router.put('/instructor/:instructorId', isSuperAdmin, updateInstructor);

// Delete instructor (only superAdmin)
router.delete('/instructor/:instructorId', isSuperAdmin, deleteInstructor);

export default router;
