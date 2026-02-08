'use client';

import { useState } from 'react';
import ReactMarkdown from 'react-markdown';

interface BookReaderProps {
  content: string;
  title: string;
}

export default function BookReader({ content, title }: BookReaderProps) {
  const [fontSize, setFontSize] = useState(18);
  const [lineHeight, setLineHeight] = useState(1.8);

  const increaseFontSize = () => setFontSize(prev => Math.min(prev + 2, 36));
  const decreaseFontSize = () => setFontSize(prev => Math.max(prev - 2, 12));
  const resetFontSize = () => setFontSize(18);

  return (
    <div className="min-h-screen bg-[#f5f1e8]">
      {/* Reading Controls - Sticky */}
      <div className="sticky top-0 z-10 bg-[#2c2416] text-white shadow-lg">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl font-serif truncate">{title}</h1>

          <div className="flex items-center gap-3">
            <span className="text-sm hidden sm:inline">Font Size:</span>
            <button
              onClick={decreaseFontSize}
              className="px-3 py-1 bg-[#3d3426] hover:bg-[#4d4436] rounded transition-colors"
              aria-label="Decrease font size"
            >
              A-
            </button>
            <span className="text-sm font-mono w-12 text-center">{fontSize}px</span>
            <button
              onClick={increaseFontSize}
              className="px-3 py-1 bg-[#3d3426] hover:bg-[#4d4436] rounded transition-colors"
              aria-label="Increase font size"
            >
              A+
            </button>
            <button
              onClick={resetFontSize}
              className="px-3 py-1 bg-[#3d3426] hover:bg-[#4d4436] rounded text-sm transition-colors"
              aria-label="Reset font size"
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Book Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-8 sm:py-12">
        <div
          className="bg-white shadow-2xl rounded-sm p-6 sm:p-8 md:p-12 lg:p-16 book-page"
          style={{
            fontSize: `${fontSize}px`,
            lineHeight: lineHeight,
          }}
        >
          <div className="prose prose-stone max-w-none">
            <ReactMarkdown
              components={{
              h1: ({node, ...props}) => <h1 className="text-3xl sm:text-4xl font-serif mb-6 mt-8 first:mt-0" {...props} />,
              h2: ({node, ...props}) => <h2 className="text-2xl sm:text-3xl font-serif mb-4 mt-6" {...props} />,
              h3: ({node, ...props}) => <h3 className="text-xl sm:text-2xl font-serif mb-3 mt-5" {...props} />,
              p: ({node, ...props}) => <p className="mb-4 text-justify" {...props} />,
              ul: ({node, ...props}) => <ul className="mb-4 ml-6 list-disc" {...props} />,
              ol: ({node, ...props}) => <ol className="mb-4 ml-6 list-decimal" {...props} />,
              li: ({node, ...props}) => <li className="mb-2" {...props} />,
              blockquote: ({node, ...props}) => (
                <blockquote className="border-l-4 border-stone-400 pl-4 italic my-4 text-stone-700" {...props} />
              ),
              code: ({node, className, children, ...props}) => {
                const inline = !className;
                return inline ? (
                  <code className="bg-stone-100 px-1 py-0.5 rounded text-sm font-mono" {...props}>
                    {children}
                  </code>
                ) : (
                  <code className="block bg-stone-100 p-4 rounded my-4 overflow-x-auto text-sm font-mono" {...props}>
                    {children}
                  </code>
                );
              },
            }}
          >
            {content}
          </ReactMarkdown>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .book-page {
          transition: font-size 0.2s ease;
        }

        @media (max-width: 640px) {
          .book-page h1 { font-size: 1.5em; }
          .book-page h2 { font-size: 1.3em; }
          .book-page h3 { font-size: 1.1em; }
        }
      `}</style>
    </div>
  );
}
