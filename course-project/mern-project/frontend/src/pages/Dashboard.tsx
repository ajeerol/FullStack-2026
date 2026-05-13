import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"
import { BookForm } from "../components/BookForm"
import { useAppDispatch } from "../app/hooks"
import { Spinner } from '../components/Spinner'
import { getBooks, reset } from "../features/books/bookSlice"
import { BookItem } from "../components/BookItem"
import { Button } from "../components/Button"
import { SearchForm } from "../components/SearchForm"


export function Dashboard() {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    const [showAddBook, setShowAddBook] = useState(true)
    const [searchPhrase, setSearchPhrase] = useState('')
    

    const { user } = useSelector((state : any) => state.auth)
    const { books, isLoading, isError, message } = useSelector((state : any) =>
    state.books)

    // Filter books by search phrase
    const filteredBooks = books.filter((book: any) =>
        book.name.toLowerCase().includes(searchPhrase.toLowerCase()) ||
        book.author.toLowerCase().includes(searchPhrase.toLowerCase()));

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

    // Set searchPhrase to filter books for display
    function onSearchChange(searchPhrase:string) {
        setSearchPhrase(searchPhrase);
    }

    // When switching between Search and Add Book -functionalities
    function handleClick() {
        setShowAddBook(!showAddBook) 
        setSearchPhrase('')
    }

    return (
        <>
           <section className='heading'>
              <div className="form-group">
                      <Button
                            text= {showAddBook ? 'Search book' : 'Add book to list'}
                            onClick={() => handleClick()}
                        />
                </div>
                <h1>Welcome {user && user.name}!</h1>
                <p>
                    Book List Dashboard
                </p>
           </section>
           
           <section>
            {showAddBook ? (<BookForm />)  : (<SearchForm onSearchChange={onSearchChange}/>)}
           </section>
           
           <section className="content">
                {filteredBooks.length > 0 ? (
                    <div className='books'>
                        {filteredBooks.map((book : any) => (
                            <BookItem key={book._id} book={book} />
                       ))}
                    </div>
                ) : (<h3> You have not added any books</h3>)}
           </section>
        </>
    )
}