
export const initDB = () => new Promise((resolve, reject) => {
    const r = indexedDB.open("QuizAppDB", 6);
    r.onerror = () => reject("db error");
    r.onsuccess = () => resolve(r.result);
    r.onupgradeneeded = e => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains("userData")) db.createObjectStore("userData", { keyPath: "id" });
        if (!db.objectStoreNames.contains("quizResults")) db.createObjectStore("quizResults", { keyPath: "id", autoIncrement: true });
        if (!db.objectStoreNames.contains("completedQuizzes")) db.createObjectStore("completedQuizzes", { keyPath: "quizId" });
        if (!db.objectStoreNames.contains("usedQuestions")) db.createObjectStore("usedQuestions", { keyPath: "id" });
    };
});

export const getAll = (db, store) => new Promise((res, rej) => {
    const tx = db.transaction(store, "readonly");
    const s = tx.objectStore(store);
    const rq = s.getAll();
    rq.onsuccess = () => res(rq.result);
    rq.onerror = () => rej("error");
});

export const put = (db, store, data) => new Promise((res, rej) => {
    const tx = db.transaction(store, "readwrite");
    const s = tx.objectStore(store);
    const rq = s.put(data);
    rq.onsuccess = () => res();
    rq.onerror = () => rej("error");
});

export const formatTime = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

