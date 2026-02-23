import BlogLayout from '@/components/BlogLayout';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';

export default function AboutPage() {
  return (
    <BlogLayout>
      <div className="bg-slate-100 py-16 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl dark:text-white">About Us</h1>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
              Learning, sharing, and building the future of the web together.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:gap-x-16">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Our Story</h2>
            <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-400">
              NebulaPress was founded with a simple mission: to provide high-quality, accessible, and practical information about modern web development. Whether you're a seasoned pro or just starting your journey, we have something for you.
            </p>
            <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-400">
              We believe that the web should be open, interactive, and beautiful. That's why we focus on technologies like React, Next.js, MDX, and Tailwind CSS.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Connect with Us</h2>
            <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-400">
              Follow us on social media to stay updated with our latest posts and projects.
            </p>
            <div className="mt-10 flex gap-x-6">
              <a href="#" className="text-slate-400 hover:text-primary transition-colors">
                <span className="sr-only">Twitter</span>
                <Twitter size={24} />
              </a>
              <a href="#" className="text-slate-400 hover:text-primary transition-colors">
                <span className="sr-only">GitHub</span>
                <Github size={24} />
              </a>
              <a href="#" className="text-slate-400 hover:text-primary transition-colors">
                <span className="sr-only">LinkedIn</span>
                <Linkedin size={24} />
              </a>
              <a href="#" className="text-slate-400 hover:text-primary transition-colors">
                <span className="sr-only">Email</span>
                <Mail size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-24 rounded-3xl bg-primary px-6 py-16 sm:px-16 sm:py-24 text-center text-white shadow-2xl overflow-hidden relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.2),transparent)] opacity-50" />
          <div className="relative z-10">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Join our community</h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-white/80">
              Subscribe to our newsletter and get the latest articles delivered straight to your inbox.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <button className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary shadow-sm hover:bg-slate-50 transition-all">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>
    </BlogLayout>
  );
}
