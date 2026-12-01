
import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import quizzes from '../data/quizzes'
import Navbar from '../components/Navbar'

function Quiz() {
    const { id } = useParams()
    const navigate = useNavigate()

    const quiz = quizzes.find((quiz) => quiz.id === Number(id))

    const [currentQuestion, setCurrentQuestion] = useState(0)
    const [selectedAnswers, setSelectedAnswers] = useState({})
    const [timeLeft, setTimeLeft] = useState(
        quiz ? quiz.duration * 60 : 0
    )

    function selectAnswer(option) {
        setSelectedAnswers({
            ...selectedAnswers,
            [currentQuestion]: option
        })
    }

    function nextQuestion() {
        setCurrentQuestion(currentQuestion + 1)
    }

    function previousQuestion() {
        setCurrentQuestion(currentQuestion - 1)
    }

    function submitQuiz() {
        let score = 0

        quiz.questions.forEach((question, index) => {
            if (selectedAnswers[index] === question.answer) {
                score++
            }
        })

        const completedQuizzes = JSON.parse(
            localStorage.getItem('completedQuizzes')
        ) || []

        const result = {
            quizId: quiz.id,
            title: quiz.title,
            score: score,
            total: quiz.questions.length,
            date: new Date().toLocaleDateString(),

            review: quiz.questions.map((question, index) => ({
                question: question.question,
                selectedAnswer: selectedAnswers[index] || 'Not answered',
                correctAnswer: question.answer,
                isCorrect: selectedAnswers[index] === question.answer
            }))
        }
        completedQuizzes.push(result)

        localStorage.setItem(
            'completedQuizzes',
            JSON.stringify(completedQuizzes)
        )

        navigate('/results', {
            state: result
        })
    }

    useEffect(() => {
        if (!quiz) return

        if (timeLeft === 0) {
            submitQuiz()
            return
        }

        const timer = setInterval(() => {
            setTimeLeft((previousTime) => previousTime - 1)
        }, 1000)

        return () => clearInterval(timer)
    }, [timeLeft])

    if (!quiz) {
        return <h1>Quiz not found</h1>
    }

    const question = quiz.questions[currentQuestion]

    return (
        <div className="quiz-page">
            <Navbar />

            <div className="quiz-container">
                <div className="quiz-header">
                    <h1>{quiz.title}</h1>

                    <h3 className="quiz-timer">
                        Time Remaining: {Math.floor(timeLeft / 60)}:
                        {String(timeLeft % 60).padStart(2, '0')}
                    </h3>
                </div>

                <div className="quiz-content">
                    <p className="question-number">
                        Question {currentQuestion + 1} of {quiz.questions.length}
                    </p>

                    <h2 className="question-text">{question.question}</h2>

                    <div className="answer-options">
                        {question.options.map((option) => (
                            <div className="answer-option" key={option}>
                                <label>
                                    <input
                                        type="radio"
                                        name="answer"
                                        value={option}
                                        checked={selectedAnswers[currentQuestion] === option}
                                        onChange={() => selectAnswer(option)}
                                    />
                                    {option}
                                </label>
                            </div>
                        ))}
                    </div>

                    <div className="quiz-navigation">
                        <button
                            onClick={previousQuestion}
                            disabled={currentQuestion === 0}
                        >
                            Previous
                        </button>

                        {currentQuestion < quiz.questions.length - 1 ? (
                            <button onClick={nextQuestion}>
                                Next
                            </button>
                        ) : (
                            <button onClick={submitQuiz}>
                                Submit Quiz
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Quiz
