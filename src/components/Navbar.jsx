
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LogOut } from 'lucide-react'

function Navbar() {
    const [showDropdown, setShowDropdown] = useState(false)
    const navigate = useNavigate()

    const subjects = [
        { name: 'Programming', path: '/programming' },
        { name: 'Web Development', path: '/web-development' },
        { name: 'Database', path: '/database' }
    ]

    function openSubject(subject) {
        navigate(`/subjects/${encodeURIComponent(subject)}`)
        setShowDropdown(false)
    }

    function logout() {
        localStorage.removeItem('isLoggedIn')
        navigate('/login')
    }

    return (
        <nav className="navbar">
            <h2 onClick={() => navigate('/dashboard')}>Quizly</h2>

            <div className="nav-links">
                <button onClick={() => navigate('/dashboard')}>
                    Dashboard
                </button>

                <div className="dropdown">
                    <button onClick={() => setShowDropdown(!showDropdown)}>
                        Available Quizzes ▼
                    </button>

                    {showDropdown && (
                        <div className="dropdown-menu">
                            {subjects.map((subject) => (
                                <button
                                    key={subject.name}
                                    onClick={() => {
                                        navigate(subject.path)
                                        setShowDropdown(false)
                                    }}
                                >
                                    {subject.name}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <button onClick={logout} className="logout-button">
                    <LogOut size={18} color='red' />
                    Logout
                </button>
            </div>
        </nav>
    )
}

export default Navbar


