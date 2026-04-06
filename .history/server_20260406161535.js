const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');
const MarkdownIt = require('markdown-it');

const app = express();
const md = new MarkdownIt();

// Configuration
const POSTS_DIR = path.join(__dirname, 'posts');
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: false }));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(bodyParser.json());

// Helper function to get all posts
function getAllPosts() {
  try {
    const files = fs.readdirSync(POSTS_DIR);
    const posts = files
      .filter(file => file.endsWith('.md'))
      .map(file => {
        const filePath = path.join(POSTS_DIR, file);
        const content = fs.readFileSync(filePath, 'utf8');
        const title = extractTitle(content) || file.replace('.md', '');
        return {
          slug: file.replace('.md', ''),
          filename: file,
          title: title,
          date: fs.statSync(filePath).mtime
        };
      })
      .sort((a, b) => b.date - a.date);
    return posts;
  } catch (err) {
    console.error('Error reading posts:', err);
    return [];
  }
}

// Helper function to extract title from markdown (first H1)
function extractTitle(content) {
  const titleMatch = content.match(/^#\s+(.+)/m);
  return titleMatch ? titleMatch[1] : null;
}

// Helper function to get a single post
function getPostBySlug(slug) {
  const filePath = path.join(POSTS_DIR, slug + '.md');
  try {
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf8');
      return {
        slug: slug,
        content: content,
        html: md.render(content),
        title: extractTitle(content) || slug
      };
    }
  } catch (err) {
    console.error('Error reading post:', err);
  }
  return null;
}

// Routes

// Home - list all posts
app.get('/', (req, res) => {
  const posts = getAllPosts();
  res.render('index', { posts });
});

// View single post
app.get('/post/:slug', (req, res) => {
  const post = getPostBySlug(req.params.slug);
  if (post) {
    res.render('post', { post });
  } else {
    res.status(404).render('404', { slug: req.params.slug });
  }
});

// Add post form (GET)
app.get('/add', (req, res) => {
  res.render('add-post');
});

// Add post (POST)
app.post('/add', (req, res) => {
  const { title, content } = req.body;
  
  if (!title || !content) {
    return res.status(400).render('add-post', {
      error: 'Title and content are required'
    });
  }

  // Create slug from title
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const filename = slug + '.md';
  const filePath = path.join(POSTS_DIR, filename);

  // Check if file already exists
  if (fs.existsSync(filePath)) {
    return res.status(400).render('add-post', {
      error: 'A post with this title already exists'
    });
  }

  // Write file
  try {
    const markdown = `# ${title}\n\n${content}`;
    fs.writeFileSync(filePath, markdown, 'utf8');
    res.redirect(`/post/${slug}`);
  } catch (err) {
    console.error('Error writing post:', err);
    res.status(500).render('add-post', {
      error: 'Error saving post'
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Blog app running at http://localhost:${PORT}`);
});
