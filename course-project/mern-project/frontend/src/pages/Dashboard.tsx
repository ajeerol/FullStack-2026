import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"
import { BookForm } from "../components/BookForm"
import { useAppDispatch } from "../app/hooks"
import { Spinner } from '../components/Spinner'
import { getBooks, reset } from "../features/books/bookSlice"
import { BookItem } from "../components/BookItem"

export function Dashboard() {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    const { user } = useSelector((state : any) => state.auth)
    const { books, isLoading, isError, message } = useSelector((state : any) =>
    state.books)


    useEffect(() => {

        if (isError) {
            console.log(message)
        }

        // Navigates to login page if no user is logged in
        if (!user) {
            navigate('/login')
        }

        // If user is logged in, get books
        if (user) {
            dispatch(getBooks());
        }

        return () => {
            dispatch(reset())
        }

    }, [user, navigate, isError, message, dispatch]);

    if (isLoading) {
        return <Spinner />
    }

    return (
        <>
           <section className='heading'>
            <h1>Welcome {user && user.name}!</h1>
            <p>
                Book List Dashboard
            </p>
           </section>
           
           <BookForm />

           <section className="content">
                {books.length > 0 ? (
                    <div className='books'>
                        {books.map((book : any) => (
                            <BookItem key={book._id} book={book} />
                       ))}
                    </div>
                ) : (<h3> You have not added any books</h3>)}
           </section>
        </>
    )
}