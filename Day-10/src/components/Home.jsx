function Home({ name, message }) {
    return (
        <main>
            <h2>Home Page</h2>
            <p>Welcome, {name}!</p>
            <p>{message}</p>
        </main>
    );
}

export default Home;