
import './assets/App.css'
import {Routes, Route} from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import NavBar from "./components/NavBar.jsx";
import RequireAuth from "./components/RequireAuth.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";

function App() {
    return (
        <Routes>
            {/* Public routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Protected routes */}
            <Route path="/" element={
                                 <RequireAuth>
                                    <>
                                        <NavBar />
                                        <div className="container">
                                            <div className="col-md-12">
                                                <HomePage />
                                            </div>
                                        </div>
                                    </>
                                </RequireAuth>
                            } />

            <Route path="/about" element={
                                      <RequireAuth>
                                         <>
                                             <NavBar />
                                             <div className="container">
                                                 <div className="col-md-12">
                                                     <AboutPage />
                                                 </div>
                                             </div>
                                         </>
                                     </RequireAuth>
                                 } />
        </Routes>
    )
}

export default App;
