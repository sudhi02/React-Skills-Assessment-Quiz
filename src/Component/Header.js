export default function Header({user}) {
    return (
        <header>
            <h1>React Quiz Master</h1>
            {user.name && <p>Hey {user.name}, welcome back to React Learning!</p>}
        </header>
    );
}