import {useState} from 'react'
import {useNavigate, Link} from 'react-router-dom'

const AUTH_URL = import.meta.env.VITE_AUTH_URL

function RegisterPage()
{
    const [userName, setUserName] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const navigate = useNavigate()

    async function handleSubmit(e)
    {
        e.preventDefault()

        try
        {
            const res = await fetch(`${AUTH_URL}/register`, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({userName, password})
            })

            const data = await res.json()

            if (!res.ok)
            {
                setError(data.error || 'Registration failed')
                return
            }

            navigate('/login')
        } catch (err)
        {
            setError('Unable to connect to the server. Please try again.')
        }
    }

    return (
        <div>
            <h1>Register</h1>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Username"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button type="submit">Register</button>
            </form>

            {error && <p>{error}</p>}

            <p>
                Already have an account? <Link to="/login">Log in</Link>
            </p>
        </div>
    )
}

export default RegisterPage
