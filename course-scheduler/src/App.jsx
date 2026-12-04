import './assets/App.css'
import {Routes, Route} from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import NavBar from "./components/NavBar.jsx";
import RequireAuth from "./components/RequireAuth.jsx";

function App() {
    return (
        <>
            <NavBar />
            <div className='container'>
                <div className='col-md-12'>
                    <Routes>
                        <Route path="/" element={
                            <RequireAuth>
                                <HomePage />
                            </RequireAuth>
                        } />
                        <Route path="/about" element={<AboutPage />} />
                        <Route path ="/register" element = {<RegisterPage />} />
                    </Routes>
                </div>
            </div>
        </>
    )
}

export default App;
