import { useEffect, useState } from "react";
import { getAll, initDB, put } from "../Util/Common";
import { questionsDatabase } from "../DB/QuestionList";
import Sidebar from "./Sidebar";
import Dashboard from "./Dashboard";
import Profile from "./Profile";
import Quizzes from "./Quizzes";
import Results from "./Results";
import ReviewQuiz from "./ReviewQuiz";
import FinishedQuiz from "./FinishedQuiz";
import Quiz from "./Quiz";
import Header from "./Header";
import FooterPage from "./Footer";

export const QuizApp = () => {
    const [db, setDb] = useState(null);
    const [activeTab, setActiveTab] = useState('Dashboard');
    const [user, setUser] = useState({ name: '', email: '' });
    const [results, setResults] = useState([]);
    const [completed, setCompleted] = useState([]);
    const [currentQuiz, setCurrentQuiz] = useState(null);
    const [qIndex, setQIndex] = useState(0);
    const [selected, setSelected] = useState(null);
    const [score, setScore] = useState(0);
    const [finished, setFinished] = useState(false);
    const [review, setReview] = useState(false);
    const [timeLeft, setTimeLeft] = useState(600);

    useEffect(() => {
        (async () => {
            const d = await initDB(); setDb(d);
            const u = await getAll(d, 'userData'); if (u[0]) setUser(u[0]);
            setResults(await getAll(d, 'quizResults'));
            setCompleted(await getAll(d, 'completedQuizzes'));
        })();
    }, []);

    useEffect(() => {
        let t;
        if (currentQuiz && !finished && !review && timeLeft > 0) {
            t = setInterval(() => setTimeLeft(s => s - 1), 1000);
        }
        if (timeLeft === 0 && currentQuiz && !finished) { finishQuiz(); }
        return () => clearInterval(t);
    }, [currentQuiz, finished, review, timeLeft]);



    const startQuiz = async (quizId) => {
        const used = (await getAll(db, 'usedQuestions')).map(u => u.id);
        const available = questionsDatabase.filter(q => !used.includes(q.id));
        const qs = available.sort(() => 0.5 - Math.random()).slice(0, 10);
        qs.forEach(q => put(db, 'usedQuestions', { id: q.id }));
        setCurrentQuiz({ id: quizId, questions: qs });
        setQIndex(0); setSelected(null); setScore(0); setFinished(false); setReview(false); setTimeLeft(600); setActiveTab('Quiz');
    };

    const handleNext = () => {
        if (selected !== null) currentQuiz.questions[qIndex].userAnswer = selected;
        if (qIndex < 9) { setQIndex(qIndex + 1); setSelected(null); }
        else finishQuiz();
    };

    const finishQuiz = () => {
        currentQuiz.questions.forEach((q, i) => { if (q.userAnswer === undefined) q.userAnswer = null; });
        const final = currentQuiz.questions.filter(q => q.userAnswer === q.correctAnswer).length;
        const passed = final >= 7;
        const result = { quizId: currentQuiz.id, score: final, total: 10, passed, timestamp: new Date().toISOString(), answers: currentQuiz.questions };
        put(db, 'quizResults', result).then(() => setResults(r => [...r, result]));
        put(db, 'completedQuizzes', { quizId: currentQuiz.id, ...result });
        setCompleted(c => [...c.filter(x => x.quizId !== currentQuiz.id), { quizId: currentQuiz.id, ...result }]);
        setScore(final); setFinished(true);
    };

    return (
        <div className="container">
            <Header user={user} />
            <div className="app-content">
                <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
                <div className="main-content">

                    {activeTab === 'Dashboard' && (
                        <Dashboard results={results} completed={completed} setActiveTab={setActiveTab} />
                    )}

                    {activeTab === 'Quizzes' && (
                        <Quizzes db={db} completed={completed} setCurrentQuiz={setCurrentQuiz} setReview={setReview} setActiveTab={setActiveTab} startQuiz={startQuiz} />
                    )}

                    {activeTab === 'Profile' && (
                        <Profile user={user} setUser={setUser} db={db} />
                    )}

                    {activeTab === 'Results' && (
                        <Results results={results} />
                    )}

                    {activeTab === 'Quiz' && currentQuiz && (
                        <div className="quiz-container">
                            {!finished && !review && (
                                <>
                                    <Quiz qIndex={qIndex} timeLeft={timeLeft} currentQuiz={currentQuiz} selected={selected} setSelected={setSelected} handleNext={handleNext} setActiveTab={setActiveTab} />
                                </>
                            )}

                            {finished && !review && (
                                <FinishedQuiz score={score} setReview={setReview} setActiveTab={setActiveTab} />
                            )}

                            {review && (
                                <ReviewQuiz currentQuiz={currentQuiz} setActiveTab={setActiveTab} />
                            )}
                        </div>)}
                </div>
            </div>
            <FooterPage />
        </div>
    );
};
