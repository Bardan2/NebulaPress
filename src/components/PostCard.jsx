'use client';

import Link from 'next/link';
import Tag from './Tag';
import { motion } from 'framer-motion';

export default function PostCard({ post }) {
  const { title, date, description, tags, image } = post.frontmatter;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
    >
      <Link href={`/blog/${post.slug}`} className="absolute inset-0 z-10">
        <span className="sr-only">View Post</span>
      </Link>
      
      <div className="aspect-video overflow-hidden">
        <img
          src={image || 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800'}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-x-3 text-xs text-slate-500 mb-3">
          <time dateTime={date}>{new Date(date).toLocaleDateString()}</time>
        </div>
        
        <h3 className="text-xl font-bold leading-6 text-slate-900 dark:text-white group-hover:text-primary transition-colors">
          {title}
        </h3>
        
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
          {description}
        </p>

        <div className="mt-auto pt-6 flex flex-wrap gap-2 relative z-20">
          {tags && tags.map((tag) => (
            <Tag key={tag} tag={tag} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
