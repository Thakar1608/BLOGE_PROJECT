const { readDB, writeDB } = require('../database');

const renderLogin = (req, res) => {
    res.render('pages/login', { error: null });
};

const renderRegister = (req, res) => {
    res.render('pages/register', { error: null });
};

const registerUser = (req, res) => {
    try {
        const { username, password } = req.body;
        const db = readDB();
        

        const existingUser = db.users.find(u => u.username === username);
        if (existingUser) {
            return res.render('pages/register', { error: 'Username already exists' });
        }
        
        db.users.push({ username, password });
        writeDB(db);
        

        res.cookie('userAuth', JSON.stringify({ username }), { httpOnly: true });
        res.redirect('/admin/dashboard');
    } catch (err) {
        console.error(err);
        res.render('pages/register', { error: 'An error occurred during registration.' });
    }
};

const loginUser = (req, res) => {
    try {
        const { username, password } = req.body;
        const db = readDB();
        const user = db.users.find(u => u.username === username && u.password === password);
        
        if (user) {

            res.cookie('userAuth', JSON.stringify({ username: user.username }), { httpOnly: true });
            res.redirect('/admin/dashboard');
        } else {
            res.render('pages/login', { error: 'Invalid username or password' });
        }
    } catch (err) {
        console.error(err);
        res.render('pages/login', { error: 'An error occurred during login.' });
    }
};

const logoutUser = (req, res) => {
    res.clearCookie('userAuth');
    res.redirect('/login');
};

module.exports = {
    renderLogin,
    renderRegister,
    registerUser,
    loginUser,
    logoutUser
};
