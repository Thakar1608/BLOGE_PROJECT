const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const mongoose = require('mongoose');

const authRoutes = require('./routes/auth');
const blogRoutes = require('./routes/blog');

const { initDB } = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;


initDB();


app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


app.use('/', authRoutes);
app.use('/admin', blogRoutes);


app.get('/', (req, res) => {
    res.redirect('/login');
});


app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
