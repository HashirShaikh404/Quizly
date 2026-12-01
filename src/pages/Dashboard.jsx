
import { useNavigate } from 'react-router-dom'
import quizzes from '../data/quizzes'
import Navbar from '../components/Navbar'

function Dashboard() {
    const navigate = useNavigate()

    const completedQuizzes = JSON.parse(
        localStorage.getItem('completedQuizzes')
    ) || []

    return (
        <div className="dashboard">
            <Navbar />

            <div className="welcome-section">
                <h1>Welcome to Quizly!</h1>
                <p>Ready to test your knowledge?</p>
            </div>

            <div className="overview-section">
                <h2>My Overview</h2>

                <div className="overview-cards">
                    <div className="stat-card">
                        <p>Available Quizzes</p>
                        <h3>{quizzes.length}</h3>
                    </div>

                    <div className="stat-card">
                        <p>Completed Quizzes</p>
                        <h3>{completedQuizzes.length}</h3>
                    </div>
                </div>
            </div>

            <div className="history-section">
                <h2>Quiz History</h2>

                {completedQuizzes.length === 0 ? (
                    <p>You haven't completed any quizzes yet.</p>
                ) : (
                    completedQuizzes.map((quiz, index) => (
                        <div key={index}>
                            <h3>{quiz.title}</h3>
                            <p>Score: {quiz.score} / {quiz.total}</p>
                            <p>Date: {quiz.date}</p>
                        </div>
                    ))
                )}
            </div>
        </div>
    )

}

export default Dashboard
