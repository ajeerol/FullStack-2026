const asyncHandler = require('express-async-handler')

// @desc    Get books
// @route   GET /api/books
// @access  Private
const getBooks = asyncHandler( async (req, res) => {
    res.status(200).json( { message: 'Get books' } )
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
    
    res.status(200).json( { message: 'Add book' } )
})

// @desc    Update book
// @route   PUT /api/books/:id
// @access  Private
const updateBook =  asyncHandler(async (req, res) => {
    res.status(200).json( { message: `Update book ${req.params.id}` } )
})

// @desc    Delete book
// @route   DELETE /api/books/:id
// @access  Private
const deleteBook =  asyncHandler(async (req, res) => {
    res.status(200).json( { message: `Delete book ${req.params.id}` } )
})

module.exports = {
    getBooks,
    addBook,
    updateBook,
    deleteBook
}