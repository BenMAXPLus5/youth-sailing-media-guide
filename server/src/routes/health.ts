import { Router } from 'express';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({
    ok: true,
    version: '1.0.0',
    time: new Date().toISOString(),
  });
});

export default router;
