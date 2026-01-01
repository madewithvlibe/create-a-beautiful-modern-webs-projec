/**
 * Storage helper for accessing Vlibe storage files
 */

// File IDs for project images
export const IMAGE_FILES = {
  '_C5A0028.jpg': 'cmjtlzyri0015ulx21jvcbsvf',
  'DM-6.jpeg': 'cmjtlzsvi000rulx2zyykum1m',
  'DM-5.jpeg': 'cmjtlzrxf000pulx2tn30ja7v',
  'DM-4.jpeg': 'cmjtlzr8w000nulx2bwsf1b12',
  'DM-10.jpeg': 'cmjtlzqd7000lulx20daqogeu',
  'IMG_3586.jpg': 'cmjtlzx240011ulx24au556c2',
  'IMG_3032.jpg': 'cmjtlzwbi000zulx2sr6j5sgp',
  'IMG_3027.jpg': 'cmjtlzvm4000xulx2c4095gfl',
  'IMG_3018.jpg': 'cmjtlzusi000vulx29447x3p5',
  'C5A0536.jpg': 'cmjtlzpfw000julx244583s74',
  '20230826-Reception-185-scaled.jpg': 'cmjtlzos2000hulx2l32klfq9'
} as const;

/**
 * Get URL for a storage file
 * Uses the project's storage proxy API which authenticates with the platform
 */
export function getStorageFileUrl(filename: keyof typeof IMAGE_FILES): string {
  const fileId = IMAGE_FILES[filename];

  // Use the project's local storage proxy API
  // This endpoint will authenticate with the platform using the project's credentials
  return `/api/storage/${fileId}`;
}

/**
 * Get all image URLs as a map
 */
export function getAllImageUrls(): Record<string, string> {
  return Object.keys(IMAGE_FILES).reduce((acc, filename) => {
    acc[filename] = getStorageFileUrl(filename as keyof typeof IMAGE_FILES);
    return acc;
  }, {} as Record<string, string>);
}
