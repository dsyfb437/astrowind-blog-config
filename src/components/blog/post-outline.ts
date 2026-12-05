/** Follow the same headings and scroll margin used by the article's native fragment links. */
export function trackOutline(outline: HTMLElement, prose: HTMLElement) {
  const sections = Array.from(outline.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')).flatMap((link) => {
    const heading = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    return heading && prose.contains(heading) ? [{ heading, link }] : [];
  });
  if (!sections.length) return;

  let active: HTMLAnchorElement | undefined;
  let frame = 0;
  let readingLine = 0;

  function update() {
    frame = 0;
    let next = sections[0].link;
    for (const { heading, link } of sections) {
      if (heading.getBoundingClientRect().top > readingLine) break;
      next = link;
    }
    if (next === active) return;
    active?.removeAttribute('aria-current');
    next.setAttribute('aria-current', 'location');
    active = next;

    if (outline.scrollHeight > outline.clientHeight) {
      const item = next.getBoundingClientRect();
      const menu = outline.getBoundingClientRect();
      if (item.top < menu.top) outline.scrollTop += item.top - menu.top;
      else if (item.bottom > menu.bottom) outline.scrollTop += item.bottom - menu.bottom;
    }
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  function resize() {
    readingLine = (parseFloat(getComputedStyle(sections[0].heading).scrollMarginTop) || 0) + 2;
    schedule();
  }

  const observer = new ResizeObserver(resize);
  observer.observe(prose);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', resize);
  resize();
  return () => {
    observer.disconnect();
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', resize);
    cancelAnimationFrame(frame);
    active?.removeAttribute('aria-current');
  };
}
