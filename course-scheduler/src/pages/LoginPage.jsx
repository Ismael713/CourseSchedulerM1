import {useState} from 'react';
import {useNavigate, Link} from 'react-router-dom';

const AUTH_URL = import.meta.env.VITE_AUTH_URL;

function LoginPage()
{
    const [userName, setUserName] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    async function handleSubmit(e)
    {
        e.preventDefault();

        try
        {
            const response = await fetch(`${AUTH_URL}/login`, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({userName, password})
            });

            const data = await response.json();

            if (!response.ok)
            {
                setError(data.error || 'Login failed');
                return;
            }

            localStorage.setItem('accessToken', data.accessToken);
            navigate('/');
        } catch (error)
        {
            setError('Unable to connect to the server. Please try again.');
        }
    }

    return (
        <div className="login-page">
            <h2>Login</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Username:</label>
                    <input
                        type="text"
                        value={userName}
                        onChange={e => setUserName(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Password:</label>
                    <input
                        type="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        required
                    />
                </div>

                <button type="submit">Login</button>
            </form>

            {error && <p className="error">{error}</p>}

            <p>
                Don't have an account? <Link to="/register">Register here</Link>
            </p>
        </div>
    );
}

export default LoginPage;
