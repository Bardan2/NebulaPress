import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ currentPage, totalPages, baseUrl = '/blog' }) {
  const isFirstPage = currentPage === 1;
  const isLastPage = currentPage === totalPages;

  return (
    <div className="flex items-center justify-center space-x-4 py-12">
      <Link
        href={isFirstPage ? '#' : `${baseUrl}?page=${currentPage - 1}`}
        className={`flex items-center space-x-1 px-4 py-2 rounded-lg border transition-all ${
          isFirstPage 
            ? 'pointer-events-none opacity-50 border-slate-200 text-slate-400' 
            : 'border-slate-300 hover:bg-slate-50 hover:border-primary hover:text-primary'
        }`}
      >
        <ChevronLeft size={18} />
        <span>Previous</span>
      </Link>

      <div className="flex space-x-2">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <Link
            key={page}
            href={`${baseUrl}?page=${page}`}
            className={`w-10 h-10 flex items-center justify-center rounded-lg border transition-all ${
              page === currentPage
                ? 'bg-primary border-primary text-white shadow-lg'
                : 'border-slate-300 hover:border-primary hover:text-primary'
            }`}
          >
            {page}
          </Link>
        ))}
      </div>

      <Link
        href={isLastPage ? '#' : `${baseUrl}?page=${currentPage + 1}`}
        className={`flex items-center space-x-1 px-4 py-2 rounded-lg border transition-all ${
          isLastPage 
            ? 'pointer-events-none opacity-50 border-slate-200 text-slate-400' 
            : 'border-slate-300 hover:bg-slate-50 hover:border-primary hover:text-primary'
        }`}
      >
        <span>Next</span>
        <ChevronRight size={18} />
      </Link>
    </div>
  );
}
