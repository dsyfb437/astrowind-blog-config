import { publishedEntries } from '~/utils/blog';
export async function GET() {
  const posts = (await publishedEntries()).sort((a, b) => +b.data.published - +a.data.published);
  return Response.json(
    posts.map(({ id, data }) => ({
      id,
      title: data.title,
      description: data.description,
      published: +data.published,
      category: data.category || '',
      password: !!data.password,
    }))
  );
}
