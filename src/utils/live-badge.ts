export async function refreshBadge(container: HTMLElement) {
  const image = container.querySelector('img');
  const source = container.dataset.liveBadge;
  if (!image || !source) return;

  try {
    await image.decode().catch(() => {});
    if (!image.isConnected) return;
    const live = image.cloneNode(false) as HTMLImageElement;
    live.removeAttribute('srcset');
    live.removeAttribute('sizes');
    live.loading = 'eager';
    live.fetchPriority = 'low';
    const url = new URL(source, document.baseURI);
    url.searchParams.set('_refresh', String(Date.now()));
    live.src = url.href;
    await live.decode();
    if (image.isConnected) image.replaceWith(live);
  } catch {
    // Keep the published badge visible if the live image cannot be loaded.
  }
}
