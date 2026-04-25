const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middleware/auth');
const blogController = require('../controllers/blogController');


router.use(requireAuth);

router.get('/dashboard', blogController.renderDashboard);
router.get('/table', blogController.renderTable);

router.get('/form', blogController.renderForm);
router.post('/form', blogController.createBlog);

router.get('/edit/:id', blogController.renderEditForm);
router.post('/edit/:id', blogController.updateBlog);

router.get('/delete/:id', blogController.deleteBlog);

module.exports = router;
