const asyncHandler = require('express-async-handler')

const Book = require('../models/bookModel')

// @desc    Get books
// @route   GET /api/books
// @access  Private
const getBooks = asyncHandler( async (req, res) => {
    const books = await Book.find()

    res.status(200).json(books)
})

// @desc    Add a new book
// @route   POST /api/books
// @access  Private
const addBook =  asyncHandler(async (req, res) => {
    
    // couldn't read req.body.text
    if ( !req.body ) {
        res.status(400)
        throw new Error('Please add a text field')
    } 

    const book = await Book.create({
        name: req.body.name,
        author: req.body.author
    })

    res.status(200).json(book)
})

// @desc    Update book
// @route   PUT /api/books/:id
// @access  Private
const updateBook =  asyncHandler(async (req, res) => {
    const book = await Book.findById(req.params.id)

    if(!book) {
        res.status(400)
        throw new Error('Book not found')
    }

    const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, { 
        new: true
    })

    res.status(200).json(updatedBook)
})

// @desc    Delete book
// @route   DELETE /api/books/:id
// @access  Private
const deleteBook =  asyncHandler(async (req, res) => {
   const book = await Book.findById(req.params.id)

    if(!book) {
        res.status(400)
        throw new Error('Book not found')
    }

    // remove() depricated
    await book.deleteOne()

    res.status(200).json({ id: req.params.id })
})

module.exports = {
    getBooks,
    addBook,
    updateBook,
    deleteBook
}