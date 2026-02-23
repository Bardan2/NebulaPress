import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const contentDirectory = path.join(process.cwd(), 'content/blog');

export async function getPostBySlug(slug) {
  try {
    const fullPath = path.join(contentDirectory, `${slug}.mdx`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    return {
      slug,
      frontmatter: data,
      content,
    };
  } catch (error) {
    return null;
  }
}

export async function getAllPosts() {
  if (!fs.existsSync(contentDirectory)) {
    return [];
  }
  
  const files = fs.readdirSync(contentDirectory);

  const posts = files
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => {
      const slug = file.replace(/\.mdx$/, '');
      const fullPath = path.join(contentDirectory, file);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data } = matter(fileContents);

      return {
        slug,
        frontmatter: data,
      };
    })
    .sort((a, b) => new Date(b.frontmatter.date) - new Date(a.frontmatter.date));

  return posts;
}

export async function getPaginatedPosts(page = 1, limit = 6) {
  const allPosts = await getAllPosts();
  const start = (page - 1) * limit;
  const end = start + limit;

  return {
    posts: allPosts.slice(start, end),
    total: allPosts.length,
    pages: Math.ceil(allPosts.length / limit),
  };
}

export async function getPostsByTag(tag) {
  const allPosts = await getAllPosts();
  return allPosts.filter((post) => 
    post.frontmatter.tags && post.frontmatter.tags.includes(tag)
  );
}

export async function getAllTags() {
  const allPosts = await getAllPosts();
  const tags = new Set();
  allPosts.forEach((post) => {
    if (post.frontmatter.tags) {
      post.frontmatter.tags.forEach((tag) => tags.add(tag));
    }
  });
  return Array.from(tags);
}
