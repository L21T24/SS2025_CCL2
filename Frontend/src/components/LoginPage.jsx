import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from "../services/apiService";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";

function LoginPage() {
    const [email, setEmail] = useState('admin@gmail.com');
    const [password, setPassword] = useState('1234');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const data = await login(email, password);
            localStorage.setItem('token', data.token);
            localStorage.setItem('user_id', data.userId);
            console.log(data);
            navigate(`/users/${data.userId}`);

        } catch (error) {
            setError(error.message);
            console.error('Login error:', error);
        }
    };

    return (
        <>
            <Header />

            <div className="login-section">
                <div>
                    <h1>Login</h1>
                    {error && <p style={{ color: 'red' }}>{error}</p>}
                    <form onSubmit={handleLogin}>
                        <div className="input-row">
                            <label htmlFor="email">Username / E-Mail</label>
                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                placeholder=" " // 👈 necessary for CSS to detect emptiness
                            />
                        </div>
                        <div className="input-row">
                            <label htmlFor="password">Password</label>
                            <input
                                type="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                placeholder=" "
                            />
                        </div>
                        <button className="cute-button" type="submit">Log In</button>
                    </form>
                </div>
                <div className="register">
                <h2>Not with us yet? <br/> Register Here!</h2>
                <Link to="/register">Register here</Link>
                </div>
            </div>

            <Footer />
        </>
    );
}

export default LoginPage;
