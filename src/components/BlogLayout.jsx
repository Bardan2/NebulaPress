'use client';

import Link from 'next/link';
import ThemeToggle from './ThemeToggle';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function BlogLayout({ children }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              {/* Mobile Menu Button */}
              <button 
                onClick={toggleMenu}
                className="mr-4 p-2 text-slate-600 dark:text-slate-400 md:hidden rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
              <Link href="/" className="text-2xl font-black text-primary">
                Nebula<span className="text-slate-900 dark:text-white">Press</span>
              </Link>
            </div>
            <nav className="hidden md:block">
              <div className="flex items-baseline space-x-8">
                <Link href="/" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Home</Link>
                <Link href="/blog" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Blog</Link>
                <Link href="/about" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">About</Link>
              </div>
            </nav>
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <button className="hidden sm:block rounded-full bg-primary px-4 py-2 text-sm font-bold text-white shadow-lg transition-transform hover:scale-105 active:scale-95">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Sidebar */}
        {isMenuOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            
            {/* Sidebar Content */}
            <div className="relative inset-y-0 left-0 w-full bg-white dark:bg-slate-900 p-6 shadow-2xl transition-transform animate-in slide-in-from-left duration-300">
              <div className="flex items-center justify-between mb-8">
                <Link href="/" onClick={toggleMenu} className="text-xl font-black text-primary">
                  NebulaPress
                </Link>
                <button onClick={toggleMenu} className="p-2 text-slate-600 dark:text-slate-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
                  <X size={24} />
                </button>
              </div>
              <nav className="flex flex-col space-y-4">
                <Link href="/" onClick={toggleMenu} className="text-lg font-medium text-slate-900 dark:text-white hover:text-primary transition-colors">Home</Link>
                <Link href="/blog" onClick={toggleMenu} className="text-lg font-medium text-slate-900 dark:text-white hover:text-primary transition-colors">Blog</Link>
                <Link href="/about" onClick={toggleMenu} className="text-lg font-medium text-slate-900 dark:text-white hover:text-primary transition-colors">About</Link>
              </nav>
              <div className="mt-auto pt-8">
                <button className="w-full rounded-xl bg-primary px-4 py-3 text-sm font-bold text-white shadow-lg">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      <main>{children}</main>

      <footer className="bg-white border-t border-slate-200 py-12 dark:bg-slate-900 dark:border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} NebulaPress. Built with Next.js and MDX.
          </p>
        </div>
      </footer>
    </div>
  );
}
