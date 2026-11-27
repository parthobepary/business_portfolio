/**
 * Photo gallery — static files in /public/images/gallery.
 *
 * Source photos were HEIC/JPEG; they are converted to WebP at two sizes:
 *   <slug>-thumb.webp  — grid thumbnail (long edge 800px)
 *   <slug>.webp        — lightbox view  (long edge 1600px)
 *
 * To add a photo: convert it to the same two sizes, drop both files in
 * /public/images/gallery, then add an entry below.
 */

export interface Photo {
  id: string
  /** Grid thumbnail */
  thumb: string
  /** Full-size image shown in the lightbox */
  full: string
  /** Describes the photo for screen readers and the lightbox caption */
  caption: string
  width: number
  height: number
  orientation: 'portrait' | 'landscape'
}

const base = '/images/gallery'

export const photos: Photo[] = [
  {
    id: 'img-6577',
    thumb: `${base}/img-6577-thumb.webp`,
    full: `${base}/img-6577.webp`,
    caption: 'At my desk, mid-build',
    width: 900,
    height: 1600,
    orientation: 'portrait',
  },
  {
    id: 'img-6601',
    thumb: `${base}/img-6601-thumb.webp`,
    full: `${base}/img-6601.webp`,
    caption: 'With the team at the office',
    width: 1600,
    height: 900,
    orientation: 'landscape',
  },
  {
    id: 'img-6702',
    thumb: `${base}/img-6702-thumb.webp`,
    full: `${base}/img-6702.webp`,
    caption: 'Office portrait',
    width: 900,
    height: 1600,
    orientation: 'portrait',
  },
  {
    id: 'img-3313',
    thumb: `${base}/img-3313-thumb.webp`,
    full: `${base}/img-3313.webp`,
    caption: 'Team outing',
    width: 1600,
    height: 900,
    orientation: 'landscape',
  },
  {
    id: 'img-6578',
    thumb: `${base}/img-6578-thumb.webp`,
    full: `${base}/img-6578.webp`,
    caption: 'With the dev team',
    width: 900,
    height: 1600,
    orientation: 'portrait',
  },
  {
    id: 'img-20231214',
    thumb: `${base}/img-20231214-thumb.webp`,
    full: `${base}/img-20231214.webp`,
    caption: 'Team dinner',
    width: 1600,
    height: 1200,
    orientation: 'landscape',
  },
]
