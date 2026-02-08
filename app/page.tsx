import Link from 'next/link';
import { getAllBooks } from '@/lib/books';

export default function Home() {
  const books = getAllBooks();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f5f1e8] to-[#e8dcc8]">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-serif font-bold text-[#2c2416] mb-4">
            Vigyan Library
          </h1>
          <p className="text-lg text-[#5a4a3a]">
            Your digital book collection
          </p>
        </header>

        {books.length === 0 ? (
          <div className="text-center py-20">
            <div className="bg-white rounded-lg shadow-lg p-12 max-w-2xl mx-auto">
              <svg
                className="w-20 h-20 mx-auto mb-6 text-[#5a4a3a]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
              <h2 className="text-2xl font-serif font-semibold mb-4">No Books Yet</h2>
              <p className="text-[#5a4a3a] mb-6">
                Add your first book by placing markdown files in the <code className="bg-stone-200 px-2 py-1 rounded">content/books</code> directory.
              </p>
              <div className="text-left bg-stone-50 rounded p-4 max-w-md mx-auto">
                <p className="text-sm font-mono text-stone-600 mb-2">Example structure:</p>
                <pre className="text-xs text-stone-700">
{`content/books/
  my-first-book/
    content.md
    metadata.json`}
                </pre>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {books.map(book => (
              <Link
                key={book.id}
                href={`/book/${book.id}`}
                className="group"
              >
                <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden h-full">
                  {book.coverImage ? (
                    <div className="h-48 bg-gradient-to-br from-[#8b7355] to-[#5a4a3a] overflow-hidden">
                      <img
                        src={book.coverImage}
                        alt={book.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ) : (
                    <div className="h-48 bg-gradient-to-br from-[#8b7355] to-[#5a4a3a] flex items-center justify-center">
                      <svg
                        className="w-20 h-20 text-white opacity-50"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                        />
                      </svg>
                    </div>
                  )}
                  <div className="p-6">
                    <h2 className="text-2xl font-serif font-semibold mb-2 text-[#2c2416] group-hover:text-[#8b7355] transition-colors">
                      {book.title}
                    </h2>
                    {book.author && (
                      <p className="text-sm text-[#5a4a3a] mb-3">by {book.author}</p>
                    )}
                    {book.description && (
                      <p className="text-[#5a4a3a] line-clamp-3">{book.description}</p>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
