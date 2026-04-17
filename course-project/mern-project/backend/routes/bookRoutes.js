const express = require('express') // Common.js module syntax
const router = express.Router()
const { getBooks, addBook, updateBook, deleteBook } = require('../controllers/bookController')
const { protect } = require('../middleware/authMiddleware')

// Route for getting books and adding a new book
router.route('/').get(protect, getBooks).post(protect, addBook)

// Route for updating or deleting a specific book
router.route('/:id').delete(protect, deleteBook).put(protect, updateBook)

module.exports = router