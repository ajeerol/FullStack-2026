import {FaSignInAlt, FaSignOutAlt, FaUser, FaBook} from 'react-icons/fa'
import {Link} from 'react-router-dom';

export function Header() {
    return (
        <header className='header'>
            <div className='logo'>
                <Link to='/'>
                <FaBook /> ReadItLister
                </Link>
            </div>
            <ul>
                <li>
                    <Link to='/login'>
                        <FaSignInAlt /> Login
                    </Link>
                </li>
                   <li>
                    <Link to='/register'>
                        <FaUser /> Register
                    </Link>
                </li>
            </ul>
        </header>
    )
}