import { getCollection } from 'astro:content';

export async function publishedProjects() {
  const projects = await getCollection('projects', ({ data }) => !data.draft);
  return projects.sort(
    (a, b) =>
      (b.data.order ?? -Infinity) - (a.data.order ?? -Infinity) ||
      b.data.published.valueOf() - a.data.published.valueOf() ||
      a.data.title.localeCompare(b.data.title)
  );
}
