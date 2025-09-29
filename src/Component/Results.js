export default function Results({ results }) {
    return (
        <>
            <h2>All Results</h2>
            {results.map(r => (<div key={r.quizId} className="quiz-item">Quiz {r.quizId} - {r.score}/10 <span className={r.passed ? 'pass' : 'fail'}>{r.passed ? 'Pass' : 'Fail'}</span></div>))}
        </>
    );
}
