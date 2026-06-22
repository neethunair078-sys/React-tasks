import { useState } from "react"
import {useNavigate} from 'react-router-dom'

export default function Login() {
    const [login, setLogin] = useState(false)
    const navigate = useNavigate()
    return (
        <>
            <button onClick={() => setLogin(!login)}>{login ? 'Log out' : 'Login'}</button>
            
            <h2>{login ? 'Welcome user!!' : 'Login first'}</h2>

            {login && 
                <button onClick={() => navigate('/dashboard')}>Go to dashboard</button>
            }
        </>
    )
}