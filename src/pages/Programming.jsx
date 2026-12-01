import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'

function Programming() {
    const navigate = useNavigate()

    return (
        <div className="programming-page">
            <Navbar />

            <div className="programming-header">
                <h1>Programming Quizzes</h1>
            </div>

            <div className="quiz-list">
                <div className="quiz-card">
                    <h3>Introduction to Javascript</h3>
                    <p>10 Questions</p>
                    <p>Duration: 5 minutes</p>

                    <button onClick={() => navigate('/quiz/1')}>
                        Start Quiz
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Programming