import { getCollection } from 'astro:content';
import { countPostCharacters } from '~/features/utils/site-stats';
export async function articleStats() {
  const entries = await getCollection('posts', ({ data }) => !data.draft && !data.password);
  return {
    posts: entries.length,
    characters: entries.reduce((sum, entry) => sum + countPostCharacters(entry.body), 0),
  };
}
