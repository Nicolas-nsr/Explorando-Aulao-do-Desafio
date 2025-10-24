const express = require('express');
const router = express.Router();
const searchController = require('../controllers/searchController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/search', authMiddleware, searchController.search);
router.post('/search/random', authMiddleware, searchController.randomSearch);
router.get('/progress', authMiddleware, searchController.progress);

module.exports = router;
