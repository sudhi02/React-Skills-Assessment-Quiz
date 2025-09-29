export default function FinishedQuiz({ score, setReview, setActiveTab }) {
    return (
        <div>
            <h2>Quiz Finished!</h2>
            <div>Your score: {score}/10</div>
            <p>{score >= 7 ? 'Pass ✅' : 'Fail ❌'}</p>
            <button className="btn btn-primary" onClick={() => setReview(true)}>Review Answers</button>
            <button className="btn btn-success" onClick={() => setActiveTab('Quizzes')}>Back</button>
        </div>
    );
}
