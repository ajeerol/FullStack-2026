const mongoose = require('mongoose')

const bookSchema = mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User'
        },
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