# Sample Book

Welcome to the Vigyan digital library reading experience!

## Features

This book reader is designed with reading comfort in mind:

### Text Magnification
Use the **A-** and **A+** buttons in the top toolbar to adjust the font size. The content will reflow smoothly to fit your viewport, ensuring nothing gets cut off.

### Responsive Design
The text automatically adjusts to your screen size, whether you're reading on:
- Desktop computers
- Tablets
- Smartphones

### Book-like Experience
The design mimics a physical book with:
- Cream-colored background for reduced eye strain
- Generous margins and padding
- Serif fonts for better readability
- Smooth scrolling

## How to Add Your Own Books

1. **Convert your PDF to Markdown** using a tool like:
   - pandoc
   - pdf2md
   - or manually extract and format the text

2. **Create a folder** in `content/books/` with your book name (use kebab-case):
   ```
   content/books/your-book-name/
   ```

3. **Add two files**:
   - `content.md` - Your book content in Markdown format
   - `metadata.json` - Book information (title, author, description)

4. **metadata.json structure**:
   ```json
   {
     "title": "Your Book Title",
     "author": "Author Name",
     "description": "A brief description of your book"
   }
   ```

## Markdown Support

This reader supports full Markdown formatting:

### Headings
Use # for headings (up to ######)

### Text Formatting
- **Bold text**
- *Italic text*
- `Inline code`

### Lists
Ordered and unordered lists work perfectly:
1. First item
2. Second item
3. Third item

Or:
- Bullet point one
- Bullet point two
- Bullet point three

### Blockquotes
> This is a blockquote. It's perfect for highlighting important passages or quotes from the text.

### Code Blocks
```
You can also include code blocks
for technical content
```

## Reading Tips

1. **Adjust the font size** to your comfort level - the default is 18px, but you can go from 12px to 36px
2. **Use your browser's full-screen mode** (usually F11) for an immersive reading experience
3. **The content adjusts automatically** as you zoom - no horizontal scrolling needed
4. **Bookmark pages** using your browser's bookmarks feature

## Long Content Example

This section demonstrates how longer text flows and remains readable at different font sizes.

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

### Another Subsection

The text remains perfectly readable even when you increase the font size significantly. The layout adapts, margins adjust, and the content never gets cut off the screen.

This is especially important for:
- Academic papers
- Technical documentation
- Long-form articles
- Books with complex formatting

## Conclusion

Enjoy your reading experience! The Vigyan library is designed to make digital reading as comfortable as possible.

Replace this sample content with your own PDF-converted markdown files to start building your digital library.

---

*This is a sample document demonstrating the capabilities of the Vigyan book reader.*
