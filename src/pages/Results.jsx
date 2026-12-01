import { useLocation, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'

function Results() {
    const location = useLocation()
    const navigate = useNavigate()

    const { score, total, title } = location.state || {}

    if (score === undefined) {
        return (
            <div className="results-page">
                <Navbar />

                <div className="no-results">
                    <h1>No results found</h1>
                    <button onClick={() => navigate('/dashboard')}>
                        Back to Dashboard
                    </button>
                </div>
            </div>
        )
    }

    const percentage = Math.round((score / total) * 100)

    let result = 'Keep Practicing!'

    if (percentage >= 80) {
        result = 'Excellent Work!'
    } else if (percentage >= 50) {
        result = 'Good Job!'
    }

    return (
        <div className="results-page">
            <Navbar />

            <div className="results-container">
                <div className="results-summary">
                    <h1>Quiz Results</h1>
                    <h2>{title}</h2>
                    <h3>{result}</h3>

                    <div className="score-details">
                        <div>
                            <p>Score</p>
                            <h2>{score} / {total}</h2>
                        </div>

                        <div>
                            <p>Percentage</p>
                            <h2>{percentage}%</h2>
                        </div>
                    </div>
                </div>

                <div className="answer-review">
                    <h2>Answer Review</h2>

                    {location.state.review.map((item, index) => (
                        <div className="review-card" key={index}>
                            <h3>Question {index + 1}</h3>

                            <p className="review-question">
                                {item.question}
                            </p>

                            <p>
                                Your Answer: {item.selectedAnswer}
                            </p>

                            <p>
                                Correct Answer: {item.correctAnswer}
                            </p>

                            <p className={item.isCorrect ? 'correct-answer' : 'incorrect-answer'}>
                                {item.isCorrect ? 'Correct!' : 'Incorrect'}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="results-actions">
                    <button onClick={() => navigate('/programming')}>
                        Try Again
                    </button>

                    <button onClick={() => navigate('/dashboard')}>
                        Dashboard
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Results