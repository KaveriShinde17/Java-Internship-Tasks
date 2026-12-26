import Header from "./components/Header";
import Home from "./components/Home";
import Footer from "./components/Footer";

function App() {
    return (
        <div>
            <Header />
            <Home name="Kaveri" message="Welcome to my React project!" />
            <Footer />
        </div>
    );
}

export default App;