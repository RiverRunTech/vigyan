import { notFound } from 'next/navigation';
import { getBook, getBookContent, getAllBooks } from '@/lib/books';
import BookReader from '@/components/BookReader';
import Link from 'next/link';

export async function generateStaticParams() {
  const books = getAllBooks();
  return books.map((book) => ({
    id: book.id,
  }));
}

export default function BookPage({ params }: { params: { id: string } }) {
  const book = getBook(params.id);
  const content = getBookContent(params.id);

  if (!book || !content) {
    notFound();
  }

  return (
    <>
      <Link
        href="/"
        className="fixed top-4 left-4 z-20 bg-white hover:bg-stone-100 text-[#2c2416] px-4 py-2 rounded-lg shadow-md transition-colors flex items-center gap-2"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 19l-7-7m0 0l7-7m-7 7h18"
          />
        </svg>
        <span className="hidden sm:inline">Back to Library</span>
      </Link>
      <BookReader content={content} title={book.title} />
    </>
  );
}
