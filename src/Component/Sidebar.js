export default function Sidebar({ activeTab, setActiveTab }) {
    return (
        <div className="sidebar">
            {['Dashboard', 'Quizzes', 'Profile', 'Results'].map(t => (
                <div key={t} className={`nav-item ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>{t}</div>
            ))}
        </div>
    );
}