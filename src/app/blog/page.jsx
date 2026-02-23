import BlogLayout from '@/components/BlogLayout';
import PostCard from '@/components/PostCard';
import Pagination from '@/components/Pagination';
import { getPaginatedPosts } from '@/lib/mdx';

export default async function BlogPage({ searchParams }) {
  const resolvedSearchParams = await searchParams;
  const page = parseInt(resolvedSearchParams.page) || 1;
  const { posts, total, pages } = await getPaginatedPosts(page, 6);

  return (
    <BlogLayout>
      <div className="bg-slate-100 py-16 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl dark:text-white">Blog</h1>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
              Browse through all our articles and stay updated with the latest in tech.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>

        {pages > 1 && (
          <Pagination currentPage={page} totalPages={pages} />
        )}
      </div>
    </BlogLayout>
  );
}
