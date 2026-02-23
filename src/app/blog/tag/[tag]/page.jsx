import BlogLayout from '@/components/BlogLayout';
import PostCard from '@/components/PostCard';
import { getPostsByTag } from '@/lib/mdx';

export default async function TagPage({ params }) {
  const { tag } = await params;
  const posts = await getPostsByTag(tag);

  return (
    <BlogLayout>
      <div className="bg-slate-100 py-16 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl dark:text-white">
              Posts tagged <span className="text-primary italic">#{tag}</span>
            </h1>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
              Showing {posts.length} posts matching this tag.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        {posts.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <p className="text-slate-500">No posts found with this tag.</p>
          </div>
        )}
      </div>
    </BlogLayout>
  );
}
