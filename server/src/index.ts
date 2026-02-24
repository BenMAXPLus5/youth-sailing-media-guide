import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { applySecurity } from './security.js';
import healthRouter from './routes/health.js';
import assessmentsRouter from './routes/assessments.js';
import recordingsRouter from './routes/recordings.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

const app = express();

// Security middleware
applySecurity(app);

// JSON body parsing
app.use(express.json({ limit: '1mb' }));

// API routes
app.use('/api', healthRouter);
app.use('/api', assessmentsRouter);
app.use('/api', recordingsRouter);

// Privacy config endpoint
app.get('/api/privacy', (_req, res) => {
  res.json({
    piiCollected: false,
    retentionDays: Number(process.env.RETENTION_DAYS) || 30,
    uploadsEnabled: true,
    bucketEnabled: !!process.env.S3_BUCKET,
    analyticsEnabled: process.env.ANALYTICS_ENABLED === 'true',
    note: 'No PII is collected by default. Recordings are optional and require consent.',
  });
});

// Serve static SPA in production
if (isProduction) {
  const clientDir = path.resolve(__dirname, '../../dist/client');
  app.use(express.static(clientDir));

  // SPA fallback — serve index.html for all non-API routes
  app.get('*', (_req, res) => {
    res.sendFile(path.join(clientDir, 'index.html'));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
  console.log(`Environment: ${isProduction ? 'production' : 'development'}`);
});

export default app;
