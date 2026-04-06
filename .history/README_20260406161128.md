# Posty Blog - A Simple Markdown Blog App

A lightweight Node.js blog application that serves markdown posts from a folder with a clean web interface.

## Features

✨ **Core Features:**
- List all blog posts on the homepage
- View individual posts with proper markdown rendering
- Create new posts via a web form
- Simple, responsive design
- Automatic slug generation from post titles
- Posts stored as markdown files for easy version control

## Project Structure

```
posty_app/
├── server.js              # Main Express server
├── package.json           # Dependencies
├── README.md             # This file
├── posts/                # Markdown posts folder
│   └── welcome-to-posty-blog.md
├── views/                # EJS templates
│   ├── layout.ejs
│   ├── index.ejs         # Homepage (list posts)
│   ├── post.ejs          # Single post view
│   ├── add-post.ejs      # Add post form
│   └── 404.ejs           # Not found page
└── public/
    └── css/
        └── style.css     # Styling
```

## Installation

1. Make sure you have Node.js installed (v14+)
2. Navigate to the project directory:
   ```bash
   cd posty_app
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

## Usage

### Start the Server

**Production mode:**
```bash
npm start
```

**Development mode (with auto-reload):**
```bash
npm run dev
```

The app will start on `http://localhost:3000`

### Creating Posts

1. Click the "+ Add Post" button in the navigation
2. Enter a post title and content
3. Use Markdown syntax for formatting
4. Click "Publish Post"
5. Your post will be saved and immediately accessible

### Post Format

Posts are automatically saved as markdown files in the `/posts` folder. The server:
- Creates a URL slug from the post title
- Extracts the first H1 heading as the post title
- Renders markdown to HTML

Example filename: `welcome-to-posty-blog.md` → URL: `/post/welcome-to-posty-blog`

## Markdown Syntax

Quick reference for formatting posts:

```markdown
# Main Heading
## Subheading
### Sub-subheading

**bold text**
*italic text*
***bold and italic***

`inline code`

[Link text](http://example.com)

- Bullet point 1
- Bullet point 2

1. Numbered item
2. Another item

> Blockquote text

```
Code block
```

---
Horizontal rule
```

## File Locations

- **Posts**: All markdown files should be placed in `/posts` folder
- **Styles**: Modify `/public/css/style.css` to customize appearance
- **Templates**: Edit EJS files in `/views` to change HTML structure

## Adding Features

Some ideas for extending the app:

- [ ] Search functionality
- [ ] Post categories/tags
- [ ] Comments system
- [ ] Delete/edit existing posts
- [ ] Post drafts
- [ ] Pagination
- [ ] RSS feed
- [ ] Dark mode

## Technologies Used

- **Express.js** - Web framework
- **EJS** - Template engine
- **markdown-it** - Markdown parser
- **body-parser** - Request parsing

## License

MIT

## Tips

- Posts are sorted by date (newest first)
- Use descriptive titles - they become the URL slug
- Plain markdown files make posts easy to backup and version control
- Custom CSS can be added to `/public/css/style.css`

Enjoy your blogging! 📝
