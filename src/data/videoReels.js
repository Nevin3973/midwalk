/**
 * Midwalk Outdoor Display Videos & Instagram Reels
 * ------------------------------------------------
 * To add a new outdoor display video or Instagram Reel later, just add an item below:
 *   - For an Instagram Reel: set `instagramUrl` (e.g. 'https://www.instagram.com/reel/CODE/')
 *   - For a self-hosted MP4/WebM video (put file in public/videos/): set `videoSrc` (e.g. '/videos/sm-street.mp4')
 *     Note: if `videoSrc` is provided, the native HTML5 video player is used automatically.
 */

export const VIDEO_REELS = [
  {
    id: 'sm-street-wall',
    title: 'SM Street Outdoor LED Wall',
    location: 'SM Street, Kozhikode',
    format: 'Fixed LED Wall',
    poster: '/instagram/sm_street_wall.jpg',
    instagramUrl: 'https://www.instagram.com/reel/Dbu7_mQRTgy/',
    videoSrc: '',
  },
  {
    id: 'pizzahut-kottayam',
    title: 'Pizza Hut — Kottayam Roadshow',
    location: 'Kottayam, Kerala',
    format: 'Custom Roadshow Van',
    poster: '/instagram/pizzahut_van.jpg',
    instagramUrl: 'https://www.instagram.com/reel/Df10h36oZ1V/',
    videoSrc: '',
  },
  {
    id: 'calicut-screens-van',
    title: 'Calicut LED Wall & Mobile Van',
    location: 'Kozhikode, Kerala',
    format: 'LED Wall + Mobile Van',
    poster: '/instagram/calicut_screens.jpg',
    instagramUrl: 'https://www.instagram.com/reel/DY5LtfNBGQe/',
    videoSrc: '',
  },
];

export function getInstagramEmbedUrl(url) {
  if (!url) return '';
  const match = url.match(/instagram\.com\/(?:reel|p|tv)\/([A-Za-z0-9_-]+)/);
  if (!match) return '';
  return `https://www.instagram.com/reel/${match[1]}/embed/captioned/`;
}

