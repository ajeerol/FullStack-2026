import { useState } from 'react'


export function SearchForm({ onSearchChange } : any) {

    const [searchPhrase, setSearchPhrase] = useState('')

    // Copilot suggested SyntheticEvent as an alternative so read also this documentation
    // react.dev/learn/typescript that introduced SynteticEvent as the base type of all events
    const onSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => { 
        e.preventDefault();
        onSearchChange(searchPhrase);
    }

    return (
        <section className='form'>
            <form onSubmit={onSubmit}>
                <div className='form-group'>
                    <input 
                        type='searchPhrase'
                        name='searchPhrase' 
                        id='searchPhrase'
                        value={searchPhrase}
                        placeholder='Search...'
                        onChange={(e) => setSearchPhrase(e.target.value)}>
                    </input>
                </div>
                <div className="form-group">
                    <button className='btn btn-block' 
                    type='submit'>Search Book</button>
                </div>
            </form>
        </section>
    )
}