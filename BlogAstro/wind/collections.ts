import { collections as legacy } from '@/content.config';
import { articleCollection } from '~/utils/collection';

export const collections = {
  posts: articleCollection('../BlogAstro/src/content/posts'),
  projects: legacy.projects,
  dynamic: legacy.dynamic,
};
