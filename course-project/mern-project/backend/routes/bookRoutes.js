const express = require('express') // Common.js module syntax
const router = express.Router()
const { getBooks, addBook, updateBook, deleteBook } = require('../controllers/bookController')

// Route for getting books and adding a new book
router.route('/').get(getBooks).post(addBook)

// Route for updating or deleting a specific book
router.route('/:id').delete(deleteBook).put(updateBook)

module.exports = router