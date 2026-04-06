# Contributing to Posty Blog

Thank you for your interest in contributing to Posty Blog! We welcome contributions from the community. This guide will help you get started.

## How to Add Posts

### Quick Start

1. **Navigate to the blog**: Open the app at `http://localhost:3000`
2. **Click "+ Add Post"** in the navigation bar
3. **Fill in the form**:
   - **Post Title**: Enter a descriptive title for your post
   - **Post Content**: Write your content using Markdown syntax
4. **Click "Publish Post"** to save your post

Your post will be instantly available on the homepage and accessible via a unique URL based on the title.

### Markdown Syntax Guide

We support standard Markdown formatting:

```markdown
# Main Heading
## Subheading
### Sub-subheading

**bold text** - Use for emphasis
*italic text* - Use for emphasis
***bold and italic***

`inline code` - For short code snippets

[Link Text](http://example.com)

- Bullet point 1
- Bullet point 2
  - Nested bullet

1. Numbered item 1
2. Numbered item 2

> Blockquote text
> Multiple lines supported

---

```code block```

**Important**: The first heading (#) in your post will be used as the post title, so include it in your content.
```

## Code Contributions

### Setting Up Development Environment

1. Clone the repository:
   ```bash
   git clone https://github.com/ahmedelassi6/posty-app-mcp-test.git
   cd posty_app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:3000`

### Making Changes

1. Create a new branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. Make your changes:
   - `server.js` - Express server logic
   - `views/` - EJS templates
   - `public/css/style.css` - Styling
   - `posts/` - Sample markdown posts

3. Test your changes locally

4. Commit your changes:
   ```bash
   git add .
   git commit -m "Brief description of changes"
   ```

5. Push to your fork:
   ```bash
   git push origin feature/your-feature-name
   ```

6. Open a pull request on GitHub

## Project Structure

```
posty_app/
├── server.js              # Main Express server
├── package.json          # Dependencies
├── posts/                # Markdown posts folder
├── views/                # EJS templates
│   ├── index.ejs        # Homepage
│   ├── post.ejs         # Single post view
│   ├── add-post.ejs     # Add post form
│   └── 404.ejs          # Error page
└── public/css/
    └── style.css         # Styling
```

## Code Style Guidelines

- Use consistent indentation (2 spaces)
- Keep functions small and focused
- Add comments for complex logic
- Use meaningful variable names
- Test changes before submitting a PR

## Common Issues

### Port Already in Use
If port 3000 is already in use, you can change it by modifying `server.js`:
```javascript
const PORT = process.env.PORT || 3000; // Change 3000 to another port
```

### Posts Not Showing
Make sure the `posts/` folder exists and contains `.md` files with proper Markdown formatting.

### CSS Not Loading
Clear your browser cache or do a hard refresh (Ctrl+Shift+R).

## Suggestions for Features

Some ideas for contributing:

- [ ] Search functionality
- [ ] Tag/category system
- [ ] Post pagination
- [ ] Edit/delete posts
- [ ] Dark mode toggle
- [ ] RSS feed
- [ ] Comments system
- [ ] Post drafts
- [ ] Mobile app version

Feel free to open an issue to discuss your ideas!

## Reporting Bugs

If you find a bug, please:

1. Check if it's already reported in [Issues](https://github.com/ahmedelassi6/posty-app-mcp-test/issues)
2. Create a new issue with:
   - Clear title describing the bug
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Your environment (OS, Node version, etc.)

## Questions?

Feel free to:
- Open an issue for questions
- Check existing issues for answers
- Review the README.md for general information

## License

By contributing to Posty Blog, you agree that your contributions will be licensed under the MIT License.

---

Happy contributing! 🎉
