const express = require('express');
const app = express();
const port = 3000;

// Middleware
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Temporary storage (array) - will reset on server restart
let posts = [];
let currentId = 1;

// HOME PAGE - Show all posts
app.get('/', (req, res) => {
    res.render('index', { posts: posts });
});

// CREATE POST - Form
app.get('/new', (req, res) => {
    res.render('new');
});

// CREATE POST - Handle form submission
app.post('/new', (req, res) => {
    const { title, content } = req.body;
    posts.push({
        id: currentId++,
        title: title,
        content: content,
        createdAt: new Date().toLocaleDateString()
    });
    res.redirect('/');
});

// EDIT POST - Form
app.get('/edit/:id', (req, res) => {
    const postId = parseInt(req.params.id);
    const post = posts.find(p => p.id === postId);
    if (!post) {
        return res.redirect('/');
    }
    res.render('edit', { post: post });
});

// EDIT POST - Handle form submission
app.post('/edit/:id', (req, res) => {
    const postId = parseInt(req.params.id);
    const { title, content } = req.body;
    
    const postIndex = posts.findIndex(p => p.id === postId);
    if (postIndex !== -1) {
        posts[postIndex].title = title;
        posts[postIndex].content = content;
    }
    
    res.redirect('/');
});

// DELETE POST
app.post('/delete/:id', (req, res) => {
    const postId = parseInt(req.params.id);
    posts = posts.filter(p => p.id !== postId);
    res.redirect('/');
});

// Start server
app.listen(port, () => {
    console.log(`Blog app running at http://localhost:${port}`);
});