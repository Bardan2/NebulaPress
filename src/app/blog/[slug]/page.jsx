import BlogLayout from '@/components/BlogLayout';
import Tag from '@/components/Tag';
import { getPostBySlug } from '@/lib/mdx';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { components } from '@/components/MdxComponents';
import { notFound } from 'next/navigation';

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const { title, date, description, tags, image, author } = post.frontmatter;

  return (
    <BlogLayout>
      <article className="mx-auto max-w-4xl px-6 py-24 lg:px-8">
        <header className="mb-12">
          <div className="flex flex-wrap gap-2 mb-6">
            {tags && tags.map((tag) => (
              <Tag key={tag} tag={tag} />
            ))}
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl dark:text-white mb-6">
            {title}
          </h1>
          <div className="flex items-center gap-4 text-slate-500">
            <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-white font-bold">
              {author ? author[0] : 'A'}
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{author || 'Admin'}</p>
              <p className="text-xs">{new Date(date).toLocaleDateString()}</p>
            </div>
          </div>
        </header>

        <div className="aspect-video overflow-hidden rounded-3xl mb-12 shadow-2xl">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="prose prose-lg prose-slate dark:prose-invert max-w-none">
          <MDXRemote source={post.content} components={components} />
        </div>
      </article>
    </BlogLayout>
  );
}
