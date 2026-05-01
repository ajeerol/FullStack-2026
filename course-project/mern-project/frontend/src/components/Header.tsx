import {FaSignInAlt, FaSignOutAlt, FaUser, FaBook} from 'react-icons/fa'
import {Link, useNavigate} from 'react-router-dom';
import { useSelector} from 'react-redux';
import { useAppDispatch } from '../app/hooks';
import {logout, reset} from '../features/auth/authSlice'


export function Header() {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const { user } = useSelector((state : any) => state.auth)

    const onLogout = () => {
        dispatch(logout());
        dispatch(reset());
        navigate('/')
    }

    return (
        <header className='header'>
            <div className='logo'>
                <Link to='/'>
                <FaBook /> ReadItLister
                </Link>
            </div>
            <ul>
                {user ? (<li>
                    <button className='btn' onClick={onLogout}>
                        <FaSignOutAlt /> Logout
                    </button>
                </li>) : (<> 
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
                </>)}
                
            </ul>
        </header>
    )
}