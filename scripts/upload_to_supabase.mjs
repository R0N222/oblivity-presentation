import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const tus = require('C:/Users/ronmu/Desktop/Projects/Oblivity-Site/node_modules/tus-js-client');

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SUPABASE_URL = 'https://oinpruupvfdcrnevibip.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9pbnBydXVwdmZkY3JuZXZpYmlwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQwOTk3MzIsImV4cCI6MjA4OTY3NTczMn0.VaY_9OtQPPX5us-dhVjwik2FVVmyPBEq8LG4pSH34eQ';
const BUCKET = 'presentation-media';

const ASSETS_DIR = path.resolve(__dirname, '../public/assets');

function getMimeType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.mp4') return 'video/mp4';
  if (ext === '.mov') return 'video/quicktime';
  if (ext === '.webm') return 'video/webm';
  if (ext === '.png') return 'image/png';
  if (ext === '.jpg' || ext === '.jpeg') return 'image/jpeg';
  if (ext === '.webp') return 'image/webp';
  return 'application/octet-stream';
}

function getAllFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      getAllFiles(filePath, fileList);
    } else {
      const ext = path.extname(file).toLowerCase();
      if (['.mp4', '.mov', '.webm'].includes(ext)) {
        fileList.push(filePath);
      }
    }
  }
  return fileList;
}

function uploadViaTus(filePath) {
  return new Promise((resolve, reject) => {
    const relativePath = path.relative(ASSETS_DIR, filePath).replace(/\\/g, '/');
    const mimeType = getMimeType(filePath);
    const fileStream = fs.createReadStream(filePath);
    const stats = fs.statSync(filePath);
    const sizeMB = (stats.size / (1024 * 1024)).toFixed(2);

    console.log(`\n⏳ Uploading [${sizeMB} MB] -> ${relativePath}...`);

    const upload = new tus.Upload(fileStream, {
      endpoint: `${SUPABASE_URL}/storage/v1/upload/resumable`,
      retryDelays: [0, 3000, 5000, 10000, 20000],
      headers: {
        authorization: `Bearer ${SUPABASE_KEY}`,
        apikey: SUPABASE_KEY,
        'x-upsert': 'true',
      },
      uploadDataDuringCreation: true,
      removeFingerprintOnSuccess: true,
      metadata: {
        bucketName: BUCKET,
        objectName: relativePath,
        contentType: mimeType,
        cacheControl: '3600',
      },
      chunkSize: 6 * 1024 * 1024, // 6MB chunks
      onError: (error) => {
        console.error(`❌ Error uploading ${relativePath}:`, error.message || error);
        reject(error);
      },
      onProgress: (bytesUploaded, bytesTotal) => {
        const percentage = ((bytesUploaded / bytesTotal) * 100).toFixed(1);
        process.stdout.write(`\r   Progress: ${percentage}% (${(bytesUploaded / 1024 / 1024).toFixed(1)}MB / ${sizeMB}MB)`);
      },
      onSuccess: () => {
        const encodedPath = relativePath.split('/').map(encodeURIComponent).join('/');
        const publicUrl = `${SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${encodedPath}`;
        console.log(`\n✅ Finished: ${relativePath}\n   URL: ${publicUrl}`);
        resolve(publicUrl);
      },
    });

    upload.start();
  });
}

async function run() {
  console.log(`Searching video assets in: ${ASSETS_DIR}`);
  const files = getAllFiles(ASSETS_DIR);
  console.log(`Found ${files.length} video files to upload.\n`);

  let successCount = 0;
  for (const file of files) {
    try {
      await uploadViaTus(file);
      successCount++;
    } catch (e) {
      console.error(`Failed ${file}`, e);
    }
  }

  console.log(`\n\n🎉 ALL DONE! ${successCount}/${files.length} video files successfully uploaded to Supabase Storage.`);
}

run().catch(console.error);
