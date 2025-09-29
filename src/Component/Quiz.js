import { formatTime } from "../Util/Common";

export default function Quiz({ qIndex, timeLeft, currentQuiz, selected, setSelected, handleNext, setActiveTab }) {
    return (
        <>
            <div>Q{qIndex + 1}/10</div>
            <div className="timer">Time Left: {formatTime(timeLeft)}</div>
            <div className="question-text">{currentQuiz?.questions[qIndex].question}</div>
            <div className="options-container">{currentQuiz?.questions[qIndex].options.map((o, i) => (<div key={i} className={`option ${selected === i ? 'selected' : ''}`} onClick={() => setSelected(i)}>{o}</div>))}</div>
            <button className="btn btn-danger" onClick={() => setActiveTab('Quizzes')}>Quit</button>
            <button className="btn btn-primary"  onClick={() => handleNext()}>{qIndex < 9 ? 'Next' : 'Finish'}</button>
        </>
    );
}
