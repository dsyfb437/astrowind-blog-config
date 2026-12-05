import PhotoSwipe from 'photoswipe';
import 'photoswipe/style.css';

interface Slide {
  src: string;
  alt: string;
  element: HTMLImageElement;
}
export function showImages(images: Slide[], index: number) {
  const viewer = new PhotoSwipe({
    dataSource: images.map(({ src, alt, element }) => ({
      src,
      alt,
      width: element.naturalWidth || element.width || 1,
      height: element.naturalHeight || element.height || 1,
    })),
    index,
    showHideAnimationType: 'fade',
    closeTitle: '关闭',
    zoomTitle: '缩放',
    arrowPrevTitle: '上一张',
    arrowNextTitle: '下一张',
    returnFocus: true,
  });
  // Lazy images in the next slide may not yet have intrinsic dimensions.
  viewer.on('imageSizeChange', ({ content }) => {
    const img = content.element;
    if (!(img instanceof HTMLImageElement) || !img.naturalWidth || content.width === img.naturalWidth) return;
    content.data.width = content.width = img.naturalWidth;
    content.data.height = content.height = img.naturalHeight;
    content.slide?.updateContentSize(true);
  });
  viewer.init();
  return viewer;
}

export function openViewer(links: HTMLAnchorElement[], trigger: HTMLAnchorElement) {
  return showImages(
    links.map((a) => {
      const element = a.querySelector('img')!;
      return { element, src: a.href, alt: element.alt };
    }),
    links.indexOf(trigger)
  );
}
