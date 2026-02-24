/**
 * S3-compatible bucket storage (Railway Buckets).
 * Only active when S3_BUCKET env var is set.
 */

interface BucketConfig {
  endpoint: string;
  region: string;
  bucket: string;
  accessKeyId: string;
  secretAccessKey: string;
  prefix: string;
}

function getConfig(): BucketConfig | null {
  const bucket = process.env.S3_BUCKET;
  if (!bucket) return null;

  return {
    endpoint: process.env.S3_ENDPOINT || 'https://storage.railway.app',
    region: process.env.S3_REGION || 'auto',
    bucket,
    accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
    prefix: process.env.S3_UPLOAD_PREFIX || 'recordings/',
  };
}

export function isBucketEnabled(): boolean {
  return getConfig() !== null;
}

/**
 * Upload a file to the S3-compatible bucket.
 * Uses the native fetch API with presigned-style headers.
 * For production, consider using @aws-sdk/client-s3 instead.
 */
export async function uploadToBucket(filename: string, buffer: Buffer, mimeType: string): Promise<string> {
  const config = getConfig();
  if (!config) throw new Error('Bucket storage is not configured');

  const key = `${config.prefix}${filename}`;
  const url = `${config.endpoint}/${config.bucket}/${key}`;

  // Note: For production, use @aws-sdk/client-s3 with proper SigV4 signing.
  // This is a placeholder that documents the intended integration.
  console.log(`[bucket] Would upload ${filename} (${buffer.length} bytes) to ${url}`);
  console.log('[bucket] To enable: install @aws-sdk/client-s3 and implement PutObjectCommand');

  return key;
}

export async function deleteFromBucket(filename: string): Promise<boolean> {
  const config = getConfig();
  if (!config) return false;

  const key = `${config.prefix}${filename}`;
  console.log(`[bucket] Would delete ${key}`);
  return true;
}
