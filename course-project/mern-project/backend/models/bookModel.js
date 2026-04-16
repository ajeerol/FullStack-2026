const mongoose = require('mongoose')

const bookSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Please add the name of the book']
        },
        author: {
            type: String,
            required: [true, 'Please add the name of the author']
        }
    }, 
    {
        timestamps: true
    }
)

module.exports = mongoose.model('Book', bookSchema)