#!/usr/bin/env tsx
/**
 * Download files from R2 storage to local assets directory
 */
import fs from 'fs';
import path from 'path';
import https from 'https';

const PROJECT_ID = 'project-1767166495060-r283wqnz2';
const ASSETS_DIR = path.join(process.cwd(), 'assets');

// Files to download from R2
const files = [
  {
    url: 'https://vlibe.ed572dd6eee07bf0fe307630be94c911.r2.cloudflarestorage.com/vlibe-storage/private/creator/cmje3o5kz001nulv406udlqog/default/_C5A0028.jpg',
    filename: '_C5A0028.jpg'
  },
  {
    url: 'https://vlibe.ed572dd6eee07bf0fe307630be94c911.r2.cloudflarestorage.com/vlibe-storage/private/creator/cmje3o5kz001nulv406udlqog/default/DM%206.jpeg',
    filename: 'DM-6.jpeg'
  },
  {
    url: 'https://vlibe.ed572dd6eee07bf0fe307630be94c911.r2.cloudflarestorage.com/vlibe-storage/private/creator/cmje3o5kz001nulv406udlqog/default/DM%205.jpeg',
    filename: 'DM-5.jpeg'
  },
  {
    url: 'https://vlibe.ed572dd6eee07bf0fe307630be94c911.r2.cloudflarestorage.com/vlibe-storage/private/creator/cmje3o5kz001nulv406udlqog/default/DM%204.jpeg',
    filename: 'DM-4.jpeg'
  },
  {
    url: 'https://vlibe.ed572dd6eee07bf0fe307630be94c911.r2.cloudflarestorage.com/vlibe-storage/private/creator/cmje3o5kz001nulv406udlqog/default/DM%2010.jpeg',
    filename: 'DM-10.jpeg'
  },
  {
    url: 'https://vlibe.ed572dd6eee07bf0fe307630be94c911.r2.cloudflarestorage.com/vlibe-storage/private/creator/cmje3o5kz001nulv406udlqog/default/IMG_3586.jpg',
    filename: 'IMG_3586.jpg'
  },
  {
    url: 'https://vlibe.ed572dd6eee07bf0fe307630be94c911.r2.cloudflarestorage.com/vlibe-storage/private/creator/cmje3o5kz001nulv406udlqog/default/IMG_3032.jpg',
    filename: 'IMG_3032.jpg'
  },
  {
    url: 'https://vlibe.ed572dd6eee07bf0fe307630be94c911.r2.cloudflarestorage.com/vlibe-storage/private/creator/cmje3o5kz001nulv406udlqog/default/IMG_3027.jpg',
    filename: 'IMG_3027.jpg'
  },
  {
    url: 'https://vlibe.ed572dd6eee07bf0fe307630be94c911.r2.cloudflarestorage.com/vlibe-storage/private/creator/cmje3o5kz001nulv406udlqog/default/IMG_3018.jpg',
    filename: 'IMG_3018.jpg'
  },
  {
    url: 'https://vlibe.ed572dd6eee07bf0fe307630be94c911.r2.cloudflarestorage.com/vlibe-storage/private/creator/cmje3o5kz001nulv406udlqog/default/C5A0536.jpg',
    filename: 'C5A0536.jpg'
  },
  {
    url: 'https://vlibe.ed572dd6eee07bf0fe307630be94c911.r2.cloudflarestorage.com/vlibe-storage/private/creator/cmje3o5kz001nulv406udlqog/default/20230826-Reception-185-scaled.jpg',
    filename: '20230826-Reception-185-scaled.jpg'
  }
];

function downloadFile(url: string, filepath: string): Promise<void> {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      if (response.statusCode === 200) {
        const fileStream = fs.createWriteStream(filepath);
        response.pipe(fileStream);
        fileStream.on('finish', () => {
          fileStream.close();
          resolve();
        });
      } else {
        reject(new Error(`Failed to download: ${response.statusCode}`));
      }
    }).on('error', reject);
  });
}

async function main() {
  // Create assets directory if it doesn't exist
  if (!fs.existsSync(ASSETS_DIR)) {
    fs.mkdirSync(ASSETS_DIR, { recursive: true });
    console.log('✅ Created assets directory');
  }

  console.log(`📥 Downloading ${files.length} files to assets directory...`);

  for (const file of files) {
    const filepath = path.join(ASSETS_DIR, file.filename);

    // Skip if file already exists
    if (fs.existsSync(filepath)) {
      console.log(`⏭️  Skipped (already exists): ${file.filename}`);
      continue;
    }

    try {
      await downloadFile(file.url, filepath);
      console.log(`✅ Downloaded: ${file.filename}`);
    } catch (error) {
      console.error(`❌ Failed to download ${file.filename}:`, error);
    }
  }

  console.log('\n✅ Download complete!');
  console.log(`📁 Assets saved to: ${ASSETS_DIR}`);
  console.log(`🔗 Reference images as: /api/assets/${PROJECT_ID}/{filename}`);
}

main().catch(console.error);
