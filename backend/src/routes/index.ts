import { Router } from 'express';
import taskRoutes from './task.routes';

const router = Router();

// Health check endpoint
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is healthy',
    timestamp: new Date().toISOString(),
  });
});

// API routes
router.use('/tasks', taskRoutes);

export default router;