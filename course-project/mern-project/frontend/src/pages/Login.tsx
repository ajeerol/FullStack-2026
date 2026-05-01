import {useState, useEffect} from 'react'
import {FaSignInAlt} from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { login, reset } from '../features/auth/authSlice'
import { useAppDispatch } from '../app/hooks'
import { toast } from 'react-toastify'
import { Spinner } from '../components/Spinner'


export function Login() {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    })
    
    const { email, password } = formData

    const navigate = useNavigate()
    const dispatch = useAppDispatch();

  
    const {user, isLoading, isError, isSuccess, message} = useSelector((
        state: any) => state.auth
    )

    useEffect(() => {
            if (isError) {
                toast.error(message)
            }
    
            if (isSuccess || user) {
                navigate('/')
            }
    
            dispatch(reset())
    
    }, [user, isError, isSuccess, message, navigate, dispatch]);


    // stackoverflow.com/questions/70043668/react-typescript-input-onchange-event-type
    // and Copilot suggested ChangeEvent as FormEvent was depricated
    const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData((prevState) => ({
            ...prevState,
            [e.target.name]: e.target.value
        }))
    }

    const onSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => { 
        e.preventDefault() 
        
        const userData = {
            email,
            password
        }

        dispatch(login(userData))
    }

    // Show spinner if state = isLoading
    if (isLoading) {
        return <Spinner />
    }

    return <>
        <section className='heading'>
            <h1>
                <FaSignInAlt /> Login
            </h1>
            <p>Please insert credentials</p>
        </section>  

        <section className='form'>
            <form onSubmit= {onSubmit}>
                <div className='form-group'>
                    <input 
                        type='email' 
                        className='form-control' 
                        id='email'
                        name='email' 
                        value={email} 
                        placeholder='Enter your email'
                        onChange={onChange} 
                    />
                </div>
                <div className='form-group'>
                    <input 
                        type='password'
                        className='form-control'
                        id='password'
                        name='password' 
                        value={password} 
                        placeholder='Enter password'
                        onChange={onChange} 
                    />
                </div>
                 <div className='form-group'>
                    <button type='submit' className='btn btn-block'>Submit</button>
                 </div>
            </form>
        </section>
    </>
}