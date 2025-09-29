export default function Quizzes({ db, completed, setCurrentQuiz, setReview, setActiveTab, startQuiz }) {
    return (
        <>
            <h2>Available Quizzes</h2>
            {db == null ? <p>Loading quizzes...</p> : (
                Array.from({ length: 50 }, (_, i) => i + 1).map(id => {
                    const done = completed.find(c => c.quizId === id);
                    return (<div key={id} className="quiz-item"><div className="quiz-title">Quiz {id}</div>
                        {done ? (<><span className={`quiz-score ${done.passed ? 'pass' : 'fail'}`}>{done.score}/10 {done.passed ? 'Pass' : 'Fail'}</span><button className="btn btn-success" onClick={() => { setCurrentQuiz(done); setReview(true); setActiveTab('Quiz'); }}>Review</button></>)
                            : (<button className="btn btn-primary" onClick={() => startQuiz(id)}>Start</button>)}
                    </div>);
                })
            )}
        </>
    );
}
