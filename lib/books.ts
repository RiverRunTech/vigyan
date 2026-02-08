import fs from 'fs';
import path from 'path';

export interface Book {
  id: string;
  title: string;
  description?: string;
  author?: string;
  coverImage?: string;
}

const booksDirectory = path.join(process.cwd(), 'content/books');

export function getAllBooks(): Book[] {
  try {
    if (!fs.existsSync(booksDirectory)) {
      return [];
    }

    const bookFolders = fs.readdirSync(booksDirectory);

    const books = bookFolders
      .filter(folder => {
        const folderPath = path.join(booksDirectory, folder);
        return fs.statSync(folderPath).isDirectory();
      })
      .map(folder => {
        const metadataPath = path.join(booksDirectory, folder, 'metadata.json');

        if (fs.existsSync(metadataPath)) {
          const metadata = JSON.parse(fs.readFileSync(metadataPath, 'utf8'));
          return {
            id: folder,
            ...metadata,
          };
        }

        return {
          id: folder,
          title: folder.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
        };
      });

    return books;
  } catch (error) {
    console.error('Error reading books:', error);
    return [];
  }
}

export function getBookContent(bookId: string): string | null {
  try {
    const contentPath = path.join(booksDirectory, bookId, 'content.md');

    if (fs.existsSync(contentPath)) {
      return fs.readFileSync(contentPath, 'utf8');
    }

    return null;
  } catch (error) {
    console.error(`Error reading book ${bookId}:`, error);
    return null;
  }
}

export function getBook(bookId: string): Book | null {
  const books = getAllBooks();
  return books.find(book => book.id === bookId) || null;
}
