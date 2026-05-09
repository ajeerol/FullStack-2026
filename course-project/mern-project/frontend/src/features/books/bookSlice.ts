import {createSlice, createAsyncThunk} from '@reduxjs/toolkit'
import bookService from '../books/bookService'
import { RootState } from '../../app/store'


const initialState = {
    books: [] as any,
    isError: false,
    isSuccess: false,
    isLoading: false,
    message: '',
}

export const createBook = createAsyncThunk<any, void, { state:RootState }>(
    'books/create', 
    async(bookData, thunkAPI) => {
        try {
            const token = thunkAPI.getState().auth.user.token
            return await bookService.createBook(bookData, token)

        } catch (error : any) {
            const message = 
                (error.response && 
                error.response.data && 
                error.response.data.message) ||
                error.message || 
                error.toString()

            return thunkAPI.rejectWithValue(message)
        }
}) 


// Get listed books
export const getBooks = createAsyncThunk<any, void, { state:RootState }>('books/getAll', async (_, thunkAPI) => {
    try {
        const token = thunkAPI.getState().auth.user.token
        return await bookService.getBooks(token)
    } catch (error : any) {
        const message = 
            (error.response && 
            error.response.data && 
            error.response.data.message) ||
            error.message || 
            error.toString()

        return thunkAPI.rejectWithValue(message)  
    }  
})

// Delete user book
export const deleteBook = createAsyncThunk<any, void, { state:RootState }>(
    'books/delete', 
    async(id : any, thunkAPI) => {
        try {
            const token = thunkAPI.getState().auth.user.token
            return await bookService.deleteBook(id, token)

        } catch (error : any) {
            const message = 
                (error.response && 
                error.response.data && 
                error.response.data.message) ||
                error.message || 
                error.toString()

        return thunkAPI.rejectWithValue(message)
    }
}) 


export const bookSlice = createSlice({
    name: 'book',
    initialState,
    reducers: {
        reset: (state : any) => initialState,
    },
    extraReducers: (builder) => {
        builder
        .addCase(createBook.pending, (state) => {
            state.isLoading = true
        })
        .addCase(createBook.fulfilled, (state, action) => {
            state.isLoading = false
            state.isSuccess = true
            state.books.push(action.payload)
        })
        .addCase(createBook.rejected, (state, action) => {
            state.isLoading = false
            state.isError = true
            state.message = action.error.message!
        })
        .addCase(getBooks.pending, (state) => {
            state.isLoading = true
        })
        .addCase(getBooks.fulfilled, (state, action) => {
            state.isLoading = false
            state.isSuccess = true
            state.books = action.payload
        })
        .addCase(getBooks.rejected, (state, action) => {
            state.isLoading = false
            state.isError = true
            state.message = action.error.message!
        })
        .addCase(deleteBook.pending, (state) => {
            state.isLoading = true
        })
        .addCase(deleteBook.fulfilled, (state, action) => {
            state.isLoading = false
            state.isSuccess = true
            state.books = state.books.filter((book : any) => book._id !== action.payload.id)
        })
        .addCase(deleteBook.rejected, (state, action) => {
            state.isLoading = false
            state.isError = true
            state.message = action.error.message!
        })
    }
})

export const { reset } = bookSlice.actions
export default bookSlice.reducer