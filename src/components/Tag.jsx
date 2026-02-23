import Link from 'next/link';

export default function Tag({ tag }) {
  return (
    <Link
      href={`/blog/tag/${tag}`}
      className="inline-block px-3 py-1 text-xs font-medium text-primary bg-primary/10 rounded-full hover:bg-primary hover:text-white transition-colors duration-200"
    >
      #{tag}
    </Link>
  );
}
