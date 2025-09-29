export default function Dashboard({ results, completed, setActiveTab }) {

    const stats = { attempted: results.length, passed: results.filter(r => r.passed).length, failed: results.filter(r => !r.passed).length };

    return (
        <>
            <h2>Dashboard</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '10px' }}>
                <div className="stat-card"><div>Total Attempted</div><div className="stat-number">{stats.attempted}</div></div>
                <div className="stat-card"><div>Passed</div><div className="stat-number">{stats.passed}</div></div>
                <div className="stat-card"><div>Failed</div><div className="stat-number">{stats.failed}</div></div>
            </div>
            <div className="dashboard-card"><h3>Recent Quiz Results</h3>
                {results.length === 0 ? <p>No results yet.</p> : (<div>{results.slice(-5).reverse().map((r, i) => (<div key={i} className="quiz-item"><div>Quiz {r.quizId}</div><div className={`quiz-score ${r.passed ? 'pass' : 'fail'}`}>{r.score}/10 {r.passed ? 'Pass' : 'Fail'}</div><div>{new Date(r.timestamp).toLocaleDateString()}</div></div>))}</div>)}
            </div>
            <div className="dashboard-card"><h3>Continue Learning</h3><p>You have {50 - completed.length} quizzes remaining.</p><button className="btn btn-primary" onClick={() => setActiveTab('Quizzes')}>Browse Quizzes</button></div>
        </>
    );
};