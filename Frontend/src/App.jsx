//import DemoFrontend from './components/DemoFrontend'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HomePage from './components/HomePage.jsx'
import LoginPage from './components/LoginPage.jsx'
import PatternPage from './components/PatternPage.jsx'

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage/>} />
                <Route path="/patterns" element={<PatternPage/>} />



            </Routes>
        </Router>
    )
}
export default App


