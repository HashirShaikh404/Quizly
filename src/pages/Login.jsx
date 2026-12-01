import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    function handleLogin(e) {
        e.preventDefault()

        if (!email || !password) {
            setError('Please enter both email and password')
            return
        }

        if (email === 'a@b.com' && password === 'abc.123') {
            localStorage.setItem('isLoggedIn', 'true')
            setError('')
            navigate('/dashboard')
        } else {
            setError('Invalid email or password')
        }
    }

    return (
        <div className="login-page">
            <div className="login-card">
                <h1>Quizly</h1>
                <p className="login-subtitle">
                    Welcome! Sign in to continue
                </p>

                <form onSubmit={handleLogin}>
                    <div className="login-input-group">
                        <label>Email</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="login-input-group">
                        <label>Password</label>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    {error && (
                        <p className="login-error">{error}</p>
                    )}

                    <button type="submit">Login</button>
                </form>
            </div>
        </div>
    )
}

export default Login