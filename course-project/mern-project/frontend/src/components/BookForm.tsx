import { useState } from 'react'
import { useAppDispatch } from '../app/hooks'
import { createBook } from '../features/books/bookSlice'


export function BookForm() {

    const [name, setName] = useState('')
    const [author, setAuthor] = useState('')

    const dispatch = useAppDispatch();

    // Copilot suggested SyntheticEvent as an alternative so read also this documentation
    // react.dev/learn/typescript that introduced SynteticEvent as the base type of all events
    const onSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => { 
        e.preventDefault();
        
        dispatch(createBook({name, author}))

        setName('');
        setAuthor('');
    }

    return (
        <section className='form'>
            <form onSubmit={onSubmit}>
                <div className='form-group'>
                    <label htmlFor='text'>The Name of the Book</label>
                    <input 
                        type='name'
                        name='name' 
                        id='name'
                        value={name}
                        onChange={(e) => setName(e.target.value)}>
                    </input>
                    <label htmlFor='text'>The Author of the Book</label>
                    <input 
                        type='author'
                        name='author' 
                        id='author'
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}>
                    </input>
                </div>
                <div className="form-group">
                    <button className='btn btn-block' 
                    type='submit'>Add Book</button>
                </div>
            </form>
        </section>
    )
}