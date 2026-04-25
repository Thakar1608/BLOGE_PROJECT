
const requireAuth = (req, res, next) => {
    const userCookie = req.cookies.userAuth;
    if (userCookie) {

        req.user = JSON.parse(userCookie);
        next();
    } else {
        res.redirect('/login');
    }
};

module.exports = { requireAuth };
