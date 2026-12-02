import { galleryConfig } from '@/config/galleryConfig';
import { getAlbumCover } from '@/utils/gallery-utils';

// Vite serves the same source photos in dev and emits them at build time.
const images = import.meta.glob<string>(
  '@/../public/gallery/*/*.{jpg,jpeg,png,webp,avif,gif,JPG,JPEG,PNG,WEBP,AVIF,GIF}',
  { eager: true, import: 'default', query: '?url' }
);
const lists = import.meta.glob<string>('@/../public/gallery/*/urls.txt', {
  eager: true,
  import: 'default',
  query: '?raw',
});

export function albums() {
  return galleryConfig.albums.map((album) => {
    const prefix = '/gallery/' + album.id + '/';
    const files = Object.entries(images)
      .filter(([path]) => path.includes(prefix))
      .sort(([a], [b]) => a.localeCompare(b));
    const defaultCover = files.find(([path]) => /\/cover\.[^/]+$/i.test(path));
    const remote = Object.entries(lists).find(([path]) => path.endsWith(prefix + 'urls.txt'))?.[1] ?? '';
    const photos = [
      ...files.map(([, src]) => src),
      ...remote
        .split(/\r?\n/)
        .map((v) => v.trim())
        .filter((v) => v && !v.startsWith('#')),
    ];
    const localCover = album.cover && files.find(([path]) => path.endsWith('/' + album.cover!.replace(/^\//, '')))?.[1];
    const cover = localCover || getAlbumCover(album, defaultCover ? [defaultCover[1], ...photos] : photos);
    return { ...album, photos, cover };
  });
}
