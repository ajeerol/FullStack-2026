import Button from './Button'
import { useLocation } from 'react-router-dom'

const Header = ({title, onAdd, showAdd}) => {

    const location = useLocation() 

    return (
        <header class='header'>
            <h1>{title}</h1>
            { location.pathname === '/' && (
                <Button 
                    color= {showAdd ? 'red' :'steelblue'}
                    text= {showAdd ? 'Close' : 'Add'}
                    onClick={onAdd}
                />
            )}
        </header>
    )
}

export default Header