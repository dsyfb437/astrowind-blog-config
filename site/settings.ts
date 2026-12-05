import { demoComments } from './sections';
import { giscus, randomCoverProviders, twikoo } from './services';

export const license = {
  enable: true,
  name: 'CC BY-NC-SA 4.0',
  url: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
};

export type CommentService = 'twikoo' | 'giscus';
export const commentServices: CommentService[] = [];
if (twikoo.envId) commentServices.push('twikoo');
if (giscus.repo && giscus.repoId && giscus.category && giscus.categoryId) commentServices.push('giscus');
export const commentsEnabled = commentServices.length > 0 || demoComments;

export function coverSources(cover: string, id: string): string[] {
  if (cover !== 'api') return [];
  const seed = Math.abs(id.split('').reduce((hash, char) => (Math.imul(hash, 31) + char.charCodeAt(0)) | 0, 0));
  return randomCoverProviders.map((source) => {
    const url = new URL(source);
    if (seed) url.searchParams.set('v', String(seed));
    return url.href;
  });
}

export const includeProtectedPosts = true;
