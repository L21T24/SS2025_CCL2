//import DemoFrontend from './components/DemoFrontend'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HomePage from './components/HomePage.jsx'
import LoginPage from './components/LoginPage.jsx'
import PatternPage from './components/PatternPage.jsx'
import UserFormPage from './components/UserFormPage.jsx'
import ProtectedRoute from "./components/ProtectedRoutes.jsx";
import PatternsFormPage from './components/PatternsFormPage.jsx'
import ThankYouPage from "./components/ThankYouPage.jsx";
import UserProfile from "./components/UserProfile.jsx";
import SinglePatternPage from './components/SinglePatternPage.jsx'
import Rulebook from './components/Rulebook.jsx'
import FaqPage from "./components/Q&APage.jsx";
import PrivacyPolicy from "./components/PrivacyPolicy.jsx";


function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage/>} />
                <Route path="/patterns" element={<PatternPage/>} />

                <Route path='/users/:id' element={<UserProfile />}  />

                <Route path='/patterns/:id' element={<SinglePatternPage />} />

                <Route path='/rulebook' element={<Rulebook />}/>

                <Route path='/Q&APage' element={<FaqPage/>}/>

                <Route path='/privacypolicy' element={<PrivacyPolicy />}/>

                <Route path='/thankyou' element={<ThankYouPage />} />


                <Route path="/user/:id" element={
                    <ProtectedRoute>
                        <UserProfile />
                    </ProtectedRoute>
                } />

                <Route path="/user/:id/edit" element={
                    <ProtectedRoute> <UserFormPage /> </ProtectedRoute>
                } />

                <Route path="/register" element={
                     <UserFormPage />
                } />

                <Route path="/newPattern" element={
                    <ProtectedRoute> <PatternsFormPage /> </ProtectedRoute>
                } />

                <Route path="/pattern/:id/edit" element={
                    <ProtectedRoute> <PatternsFormPage /> </ProtectedRoute>
                } />





            </Routes>
        </Router>
    )
}
export default App


