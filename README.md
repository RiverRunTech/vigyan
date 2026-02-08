# Vigyan Library

A beautiful digital book reader built with Next.js, designed for comfortable reading with magnifiable text and responsive layouts.

## Features

- 📚 **Multiple Books Support** - Organize and read multiple books from your library
- 🔍 **Magnifiable Text** - Adjust font size from 12px to 36px without content being cut off
- 📱 **Fully Responsive** - Content adapts perfectly to any viewport (desktop, tablet, mobile)
- 📖 **Book-like Experience** - Cream-colored background, serif fonts, and generous spacing for comfortable reading
- ⚡ **Fast & Static** - Built with Next.js for blazing-fast page loads
- 🎨 **Beautiful UI** - Clean, distraction-free interface focused on reading

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your library.

### 3. Add Your Books

Books are stored in the `content/books/` directory. Each book should have its own folder.

#### Directory Structure

```
content/books/
  my-book/
    content.md          # Book content in Markdown
    metadata.json       # Book information
  another-book/
    content.md
    metadata.json
```

#### Create a New Book

1. **Create a folder** in `content/books/` with your book name (use kebab-case):
   ```bash
   mkdir -p content/books/your-book-name
   ```

2. **Add `metadata.json`**:
   ```json
   {
     "title": "Your Book Title",
     "author": "Author Name",
     "description": "A brief description of your book",
     "coverImage": "/covers/your-book.jpg"
   }
   ```

3. **Add `content.md`** with your book content in Markdown format

## Converting PDFs to Markdown

You can convert your PDF books to Markdown using these tools:

### Using pandoc
```bash
pandoc input.pdf -o output.md
```

### Using pdf2md
```bash
npm install -g pdf2md
pdf2md input.pdf > output.md
```

### Manual Method
1. Copy text from PDF
2. Format it in Markdown
3. Save as `content.md`

## Reading Experience

The reader provides:
- **Font size controls** (A-, A+, Reset buttons)
- **Smooth text reflow** - content never gets cut off when magnified
- **Back to library** button for easy navigation
- **Markdown rendering** with support for:
  - Headings (h1-h6)
  - Bold, italic, code
  - Lists (ordered & unordered)
  - Blockquotes
  - Code blocks
  - And more!

## Project Structure

```
vigyan/
├── app/
│   ├── page.tsx              # Library homepage
│   └── book/[id]/
│       └── page.tsx          # Individual book reader
├── components/
│   └── BookReader.tsx        # Main reading component
├── content/
│   └── books/                # Your books go here
│       └── sample-book/
│           ├── content.md
│           └── metadata.json
└── lib/
    └── books.ts              # Book management utilities
```

## Deployment

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Build for Production

```bash
npm run build
npm run start
```

## Tech Stack

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **react-markdown** - Markdown rendering

## License

MIT

---

Built with ❤️ by RiverRun Tech
