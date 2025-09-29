export default function ReviewQuiz({ currentQuiz, setActiveTab }) {
    return (
        <div>
            <h2>Review Quiz {currentQuiz?.id}</h2>
            {currentQuiz?.answers?.map((a, i) => (
                <div key={i} className="review-item">
                    <div><b>Q{i + 1}:</b> {a.question}</div>
                    <div className={`user-answer ${a.userAnswer === a.correctAnswer ? 'correct' : 'incorrect'}`}>
                        Your Answer: {a.userAnswer != null ? a.options[a.userAnswer] : "No Answer"}
                    </div>
                    <div className="correct-answer">Correct Answer: {a.options[a.correctAnswer]}</div>
                    <div className="explanation">{a.explanation}</div>
                </div>
            ))}
            <button className="btn btn-success" onClick={() => setActiveTab('Quizzes')}>Back</button>
        </div>
    );
}
