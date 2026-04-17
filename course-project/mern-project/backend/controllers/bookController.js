const asyncHandler = require('express-async-handler')

const Book = require('../models/bookModel')
const User = require('../models/userModel')

// @desc    Get books
// @route   GET /api/books
// @access  Private
const getBooks = asyncHandler( async (req, res) => {
    const books = await Book.find({ user: req.user.id })

    res.status(200).json(books)
})

// @desc    Add a new book
// @route   POST /api/books
// @access  Private
const addBook =  asyncHandler(async (req, res) => {
    
    if ( !req.body || !req.body.name || !req.body.author) {
        res.status(400)
        throw new Error('Please add a text field')
    } 

    const book = await Book.create({
        name: req.body.name,
        author: req.body.author,
        user: req.user.id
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

    const user = await User.findById(req.user.id)

    // Check for user
    if (!user) {
        res.status(401)
        throw new Error('User not found')
    }

    // Check that the logged in user matches the book user
    if (book.user.toString() !== user.id) {
        res.status(401)
        throw new Error('User not authorized')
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

    const user = await User.findById(req.user.id)

    // Check for user
    if (!user) {
        res.status(401)
        throw new Error('User not found')
    }

    // Check that the logged in user matches the book user
    if (book.user.toString() !== user.id) {
        res.status(401)
        throw new Error('User not authorized')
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