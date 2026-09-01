const SUPABASE_STORAGE_URL =
  import.meta.env.VITE_MEDIA_BASE_URL ||
  'https://oinpruupvfdcrnevibip.supabase.co/storage/v1/object/public/presentation-media';

/**
 * Resolves a local asset path or relative video path to the Supabase Storage CDN URL.
 */
export function getMediaUrl(path: string | undefined): string {
  if (!path) return '';
  
  // Return as-is if already a full remote URL
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return path;
  }

  // Strip leading '/assets/' or '/'
  let cleanPath = path;
  if (cleanPath.startsWith('/assets/')) {
    cleanPath = cleanPath.substring('/assets/'.length);
  } else if (cleanPath.startsWith('assets/')) {
    cleanPath = cleanPath.substring('assets/'.length);
  } else if (cleanPath.startsWith('/')) {
    cleanPath = cleanPath.substring(1);
  }

  // Split and encode each segment (handling spaces, special chars)
  const encodedSegments = cleanPath
    .split('/')
    .map(segment => decodeURIComponent(segment)) // clean in case it was already %20
    .map(segment => encodeURIComponent(segment))
    .join('/');

  return `${SUPABASE_STORAGE_URL}/${encodedSegments}`;
}
