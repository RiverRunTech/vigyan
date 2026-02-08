#!/usr/bin/env node

/**
 * PDF to Markdown Converter Helper
 *
 * This script helps you convert PDFs to markdown format for Vigyan library.
 *
 * Usage:
 *   node utils/pdf-to-md.js input.pdf output-book-name
 *
 * Requirements:
 *   - Install pandoc: https://pandoc.org/installing.html
 *   - Or use pdf2md: npm install -g pdf2md
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);

if (args.length < 2) {
  console.error('Usage: node utils/pdf-to-md.js <input.pdf> <book-name>');
  console.error('Example: node utils/pdf-to-md.js my-book.pdf my-book');
  process.exit(1);
}

const [inputPdf, bookName] = args;

// Check if input file exists
if (!fs.existsSync(inputPdf)) {
  console.error(`Error: File "${inputPdf}" not found`);
  process.exit(1);
}

// Create book directory
const bookDir = path.join(__dirname, '..', 'content', 'books', bookName);

if (fs.existsSync(bookDir)) {
  console.error(`Error: Book directory "${bookName}" already exists`);
  process.exit(1);
}

fs.mkdirSync(bookDir, { recursive: true });

// Try pandoc first
console.log('Converting PDF to Markdown...');
try {
  const outputPath = path.join(bookDir, 'content.md');
  execSync(`pandoc "${inputPdf}" -o "${outputPath}"`, { stdio: 'inherit' });
  console.log(`✓ Converted to: ${outputPath}`);
} catch (error) {
  console.error('Error: pandoc not found or conversion failed');
  console.error('Please install pandoc: https://pandoc.org/installing.html');
  console.error('Or manually create the markdown file in:', bookDir);

  // Create empty file with instructions
  const instructions = `# ${bookName}\n\nReplace this with your book content.\n\nConvert your PDF using:\n- pandoc\n- pdf2md\n- Or manually copy and format the text`;
  fs.writeFileSync(path.join(bookDir, 'content.md'), instructions);
}

// Create metadata template
const metadata = {
  title: bookName.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
  author: "Unknown Author",
  description: "Add a description for this book"
};

fs.writeFileSync(
  path.join(bookDir, 'metadata.json'),
  JSON.stringify(metadata, null, 2)
);

console.log(`\n✓ Book created at: content/books/${bookName}`);
console.log(`\nNext steps:`);
console.log(`1. Edit content/books/${bookName}/metadata.json to add book details`);
console.log(`2. Review and format content/books/${bookName}/content.md`);
console.log(`3. Run 'npm run dev' to view your book`);
