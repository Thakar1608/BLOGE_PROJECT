const { readDB, writeDB } = require('../database');

const renderDashboard = (req, res) => {
    try {
        const db = readDB();
        const blogs = db.blogs.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);
        res.render('pages/dashboard', { user: req.user, blogs });
    } catch (err) {
        console.error(err);
        res.send('Error loading dashboard');
    }
};

const renderTable = (req, res) => {
    try {
        const db = readDB();
        const blogs = db.blogs.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        res.render('pages/table', { user: req.user, blogs });
    } catch (err) {
        console.error(err);
        res.send('Error loading table');
    }
};

const renderForm = (req, res) => {
    res.render('pages/form', { user: req.user, error: null, blog: null });
};

const renderEditForm = (req, res) => {
    try {
        const db = readDB();
        const blog = db.blogs.find(b => b._id === req.params.id);
        if (!blog) return res.send('Blog not found');
        res.render('pages/form', { user: req.user, error: null, blog });
    } catch (err) {
        console.error(err);
        res.send('Error loading edit form');
    }
};

const createBlog = (req, res) => {
    try {
        const { title, content } = req.body;
        const db = readDB();
        db.blogs.push({
            _id: Date.now().toString(),
            title,
            content,
            author: req.user.username,
            createdAt: new Date().toISOString()
        });
        writeDB(db);
        res.redirect('/admin/table');
    } catch (err) {
        console.error(err);
        res.render('pages/form', { user: req.user, error: 'Error creating blog', blog: null });
    }
};

const updateBlog = (req, res) => {
    try {
        const { title, content } = req.body;
        const db = readDB();
        const blogIndex = db.blogs.findIndex(b => b._id === req.params.id);
        if (blogIndex !== -1) {
            db.blogs[blogIndex].title = title;
            db.blogs[blogIndex].content = content;
            writeDB(db);
        }
        res.redirect('/admin/table');
    } catch (err) {
        console.error(err);
        res.send('Error updating blog');
    }
};

const deleteBlog = (req, res) => {
    try {
        const db = readDB();
        db.blogs = db.blogs.filter(b => b._id !== req.params.id);
        writeDB(db);
        res.redirect('/admin/table');
    } catch (err) {
        console.error(err);
        res.send('Error deleting blog');
    }
};

module.exports = {
    renderDashboard,
    renderTable,
    renderForm,
    renderEditForm,
    createBlog,
    updateBlog,
    deleteBlog
};
