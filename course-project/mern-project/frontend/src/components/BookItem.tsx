import { useAppDispatch } from "../app/hooks"
import { deleteBook } from '../features/books/bookSlice'

export function BookItem({book}) {

  const dispatch = useAppDispatch()

    return (
        <div className='book'>
            <div>
             {new Date(book.createdAt).toUTCString()}
            </div>
              <h2>{book.name}</h2>
              <h3>{book.author}</h3>
            <button onClick={() => dispatch(deleteBook(book._id))} className='close'>X</button>
        </div>
    )
}