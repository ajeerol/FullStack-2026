import axios from "axios";


const API_URL = '/api/books/'

// Create new book
const createBook = async (bookData: any,  token : any) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    }

    const response = await axios.post(API_URL, bookData, config)

    return response.data
}

// Get the books of the user
const getBooks = async (token : any) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    }

    const response = await axios.get(API_URL, config)
    
    return response.data
}

// Delete new book
const deleteBook = async (bookId: number,  token : any) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    }

    const response = await axios.delete(API_URL + bookId, config)

    return response.data
}

const bookService = {
    createBook,
    getBooks,
    deleteBook
}

export default bookService
