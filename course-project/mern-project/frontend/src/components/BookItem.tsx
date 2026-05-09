import { useAppDispatch } from "../app/hooks"
import { deleteBook } from '../features/books/bookSlice'
import { FaTimes } from "react-icons/fa"

export function BookItem({book} : {book: any}) {

  const dispatch = useAppDispatch()

    return (
        <div className='book'>
              <h2>{book.name}</h2>
              <h3>{book.author}</h3>
            <button onClick={() => dispatch(deleteBook(book._id))} className='close'><FaTimes /></button>
            <div className="timeStamp">
             {new Date(book.createdAt).toDateString()}
            </div>
        </div>
    )
}