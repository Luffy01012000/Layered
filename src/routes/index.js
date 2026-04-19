import { Router } from 'express';
import toolRoutes from './toolRoutes.js';

const router = Router();

router.get('/health', (req, res) => {
  res
    .status(200)
    .json({
      statusCode: 200,
      status: 'healthy',
      timestamp: new Date().toISOString(),
      message: 'OK',
      version: '1.0.0',
      uptime: process.uptime(),
    });
});

router.use('/tools', toolRoutes);

export default router;
