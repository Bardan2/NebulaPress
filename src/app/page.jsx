import BlogLayout from '@/components/BlogLayout';
import PostCard from '@/components/PostCard';
import { getAllPosts } from '@/lib/mdx';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default async function Home() {
  const posts = await getAllPosts();
  const featuredPosts = posts.slice(0, 3);

  return (
    <BlogLayout>
      <div className="relative isolate min-h-[600px] flex items-center justify-center overflow-hidden bg-white dark:bg-slate-950 px-6 py-24 sm:py-32 lg:px-8">
        {/* Animated Background Blobs */}
        <div className="absolute top-0 -left-4 w-72 h-72 bg-primary/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" />
        <div className="absolute top-0 -right-4 w-72 h-72 bg-purple-300 dark:bg-purple-900/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 dark:bg-pink-900/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000" />
        
          <div className="text-center">
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold tracking-wider text-primary uppercase bg-primary/10 rounded-full">
              Welcome to NebulaPress
            </span>
            <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 sm:text-7xl dark:text-white mb-8">
              Thoughts, stories and <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">ideas.</span>
            </h1>
            <p className="mt-6 text-xl leading-8 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Exploring the intersection of modern web development, design systems, and creative technology.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/blog"
                className="rounded-full bg-primary px-8 py-4 text-sm font-bold text-white shadow-xl hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-all hover:scale-105 active:scale-95"
              >
                Start Reading
              </Link>
              <Link href="/about" className="text-sm font-bold leading-6 text-slate-900 dark:text-white hover:text-primary transition-colors">
                Our Story <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
      </div>

      <section className="mx-auto max-w-7xl px-6 lg:px-8 py-24">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">Featured Posts</h2>
          <Link href="/blog" className="group flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
            View all posts <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featuredPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </BlogLayout>
  );
}
