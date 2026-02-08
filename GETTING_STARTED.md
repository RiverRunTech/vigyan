# Getting Started with Vigyan Library

## Quick Start

### 1. Create GitHub Repository

The repository is ready locally but needs to be created on GitHub:

```bash
# Go to https://github.com/organizations/riverruntech/repositories/new
# Repository name: vigyan
# Make it public or private as you prefer
# Don't initialize with README (we already have one)
```

Then push your code:

```bash
git push -u origin main
```

### 2. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your library!

### 3. Add Your First Book from PDF

#### Option A: Using the Helper Script

```bash
node utils/pdf-to-md.js path/to/your-book.pdf book-name
```

This will:
- Create `content/books/book-name/` directory
- Convert PDF to markdown (requires pandoc)
- Generate metadata template
- Give you next steps

#### Option B: Manual Process

1. **Convert PDF to Markdown** using one of these tools:

   **Using pandoc** (recommended):
   ```bash
   # Install pandoc first: https://pandoc.org/installing.html
   pandoc your-book.pdf -o output.md
   ```

   **Using pdf2md**:
   ```bash
   npm install -g pdf2md
   pdf2md your-book.pdf > output.md
   ```

   **Manual extraction**:
   - Copy text from PDF
   - Format in Markdown
   - Save as `.md` file

2. **Create Book Directory**:
   ```bash
   mkdir -p content/books/my-book
   ```

3. **Add the converted content**:
   ```bash
   # Copy your markdown content
   cp output.md content/books/my-book/content.md
   ```

4. **Create metadata.json**:
   ```json
   {
     "title": "Your Book Title",
     "author": "Author Name",
     "description": "A brief description of your book",
     "coverImage": "/covers/book-cover.jpg"
   }
   ```

5. **View your book**:
   - Restart dev server if running
   - Visit http://localhost:3000
   - Click on your book

## Key Features to Try

### 1. Text Magnification
- Click **A+** to increase font size
- Click **A-** to decrease font size
- Click **Reset** to go back to default
- Notice how content reflows without being cut off

### 2. Responsive Design
- Resize your browser window
- Open on mobile device
- Text automatically adjusts to viewport

### 3. Multiple Books
- Add more books using the same structure
- They'll all appear on the homepage
- Each gets its own URL: `/book/[book-name]`

## Adding Multiple Books

Your library structure should look like:

```
content/books/
├── first-book/
│   ├── content.md
│   └── metadata.json
├── second-book/
│   ├── content.md
│   └── metadata.json
└── third-book/
    ├── content.md
    └── metadata.json
```

Each book will automatically appear on the homepage!

## Customization

### Change Colors
Edit the colors in `components/BookReader.tsx` and `app/page.tsx`:
- Background: `bg-[#f5f1e8]` (cream)
- Header: `bg-[#2c2416]` (dark brown)
- Hover colors: `hover:bg-[#8b7355]`

### Change Fonts
Fonts are configured in `app/layout.tsx`. The reader uses:
- `font-serif` for headings
- System fonts for body text

### Adjust Font Size Range
In `BookReader.tsx`, modify:
```typescript
const increaseFontSize = () => setFontSize(prev => Math.min(prev + 2, 36)); // max 36px
const decreaseFontSize = () => setFontSize(prev => Math.max(prev - 2, 12)); // min 12px
```

## Deployment

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Build for Production

```bash
npm run build
npm run start
```

## Tips for Best Reading Experience

1. **PDF Conversion Quality**:
   - Clean up formatting after conversion
   - Add proper heading levels (#, ##, ###)
   - Check for broken lists or formatting

2. **Markdown Formatting**:
   - Use `#` for chapter titles
   - Use `##` for sections
   - Use `###` for subsections
   - Add blank lines between paragraphs

3. **Book Metadata**:
   - Add good descriptions for the library view
   - Consider adding cover images
   - Author information helps with organization

## Troubleshooting

### PDF Conversion Issues
- **pandoc not found**: Install from https://pandoc.org/installing.html
- **Poor conversion quality**: Try cleaning the PDF first or manual formatting
- **Missing images**: Images from PDFs need to be extracted separately

### Build Errors
- Run `npm install` if dependencies are missing
- Check that all `metadata.json` files are valid JSON
- Ensure all `content.md` files exist

### Books Not Appearing
- Check directory structure: `content/books/[book-name]/`
- Both `content.md` and `metadata.json` must exist
- Restart dev server after adding new books

## Next Steps

1. Create the GitHub repository
2. Push your code: `git push -u origin main`
3. Add your PDF books
4. Customize the styling
5. Deploy to production

Happy reading! 📚
