import { createRequire } from 'module';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const require = createRequire(import.meta.url);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let S3Client, PutObjectCommand, DeleteObjectCommand;

try {
  ({ S3Client, PutObjectCommand, DeleteObjectCommand } = require('@aws-sdk/client-s3'));
} catch (e) {
  const altPath = path.resolve(__dirname, '../../../kafoodaulityapp/node_modules/@aws-sdk/client-s3');
  ({ S3Client, PutObjectCommand, DeleteObjectCommand } = require(altPath));
}

const region = process.env.AWS_REGION || 'ap-south-1';
const BUCKET_NAME = process.env.AWS_S3_BUCKET_NAME || 'ftp-bucket-ka';

const s3Client = new S3Client({
  region,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

/**
 * Upload a file to S3 bucket in school-food/ folder
 * @param {Buffer} fileBuffer - File buffer
 * @param {string} key - S3 object key (e.g. school-food/xyz.jpg)
 * @param {string} contentType - MIME type
 * @returns {Promise<string>} - S3 public URL
 */
export const uploadToS3 = async (fileBuffer, key, contentType) => {
  try {
    const command = new PutObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
      Body: fileBuffer,
      ContentType: contentType,
    });

    await s3Client.send(command);
    const publicUrl = `https://${BUCKET_NAME}.s3.${region}.amazonaws.com/${key}`;
    return publicUrl;
  } catch (error) {
    console.error('Error uploading to S3:', error);
    throw error;
  }
};

/**
 * Delete a file from S3
 * @param {string} key - S3 key or full URL
 */
export const deleteFromS3 = async (key) => {
  try {
    const s3Key = key.includes('amazonaws.com/') 
      ? key.split('amazonaws.com/')[1] 
      : key;

    const command = new DeleteObjectCommand({
      Bucket: BUCKET_NAME,
      Key: s3Key,
    });

    await s3Client.send(command);
  } catch (error) {
    console.error('Error deleting from S3:', error);
    throw error;
  }
};

/**
 * Helper to convert legacy Cloudinary URL to S3 URL
 * @param {string} url 
 * @returns {string}
 */
export const convertCloudinaryToS3Url = (url) => {
  if (!url || typeof url !== 'string') return url;
  if (url.includes('res.cloudinary.com')) {
    const match = url.match(/school-food\/([^?#]+)/);
    if (match && match[1]) {
      return `https://${BUCKET_NAME}.s3.${region}.amazonaws.com/school-food/${match[1]}`;
    }
  }
  return url;
};

export default {
  uploadToS3,
  deleteFromS3,
  convertCloudinaryToS3Url,
  BUCKET_NAME,
};
