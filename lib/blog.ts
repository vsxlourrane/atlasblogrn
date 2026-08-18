import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const postsDirectory = path.join(process.cwd(), 'content/blog');

export interface Post {
  slug: string;
  title: string;
  description: string;
  pubDate: string;
  author: string;
  tags: string[];
  image: string;
  content: string;
  [key: string]: unknown;
}

export function getAllPosts(): Post[] {
  if (!fs.existsSync(postsDirectory)) {
    console.warn('⚠️ Pasta content/blog não encontrada');
    return [];
  }

  const filenames = fs.readdirSync(postsDirectory);
  const posts = filenames
    .filter((filename) => filename.endsWith('.md') || filename.endsWith('.mdx'))
    .map((filename): Post | null => {
      const filePath = path.join(postsDirectory, filename);
      const fileContent = fs.readFileSync(filePath, 'utf8');

      try {
        const { data, content } = matter(fileContent);
        return {
          slug: filename.replace(/\.mdx?$/, ''),
          ...data,
          content,
          title: data.title || 'Sem título',
          description: data.description || '',
          pubDate: data.pubDate || new Date().toISOString(),
          author: data.author || 'Equipe Atlas',
          tags: Array.isArray(data.tags) ? data.tags : [],
          image: data.image || '/images/blog/default.webp',
        } satisfies Post;
      } catch (error) {
        console.error(`❌ Erro ao processar ${filename}:`, error);
        return null;
      }
    })
    .filter((post): post is Post => post !== null);

  posts.sort((a, b) => {
    const dateA = new Date(a.pubDate).getTime();
    const dateB = new Date(b.pubDate).getTime();
    return dateB - dateA;
  });

  return posts;
}

export function getPostBySlug(slug: string): Post | null {
  if (!slug) return null;

  const filePath = path.join(postsDirectory, `${slug}.md`);
  if (!fs.existsSync(filePath)) {
    const mdxPath = path.join(postsDirectory, `${slug}.mdx`);
    if (!fs.existsSync(mdxPath)) return null;

    const fileContent = fs.readFileSync(mdxPath, 'utf8');
    const { data, content } = matter(fileContent);
    return {
      slug,
      ...data,
      content,
      title: data.title || 'Sem título',
      description: data.description || '',
      pubDate: data.pubDate || new Date().toISOString(),
      author: data.author || 'Equipe Atlas',
      tags: Array.isArray(data.tags) ? data.tags : [],
      image: data.image || '/images/blog/default.webp',
    } satisfies Post;
  }

  const fileContent = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(fileContent);

  return {
    slug,
    ...data,
    content,
    title: data.title || 'Sem título',
    description: data.description || '',
    pubDate: data.pubDate || new Date().toISOString(),
    author: data.author || 'Equipe Atlas',
    tags: Array.isArray(data.tags) ? data.tags : [],
    image: data.image || '/images/blog/default.webp',
  } satisfies Post;
}

export function getAllSlugs() {
  if (!fs.existsSync(postsDirectory)) return [];
  
  const filenames = fs.readdirSync(postsDirectory);
  return filenames
    .filter((filename) => filename.endsWith('.md') || filename.endsWith('.mdx'))
    .map((filename) => filename.replace(/\.mdx?$/, ''));
}