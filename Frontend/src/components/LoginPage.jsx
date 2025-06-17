import React, { useState } from 'react';
import {Link, useNavigate} from 'react-router-dom';
import { login } from "../services/apiService";
import Header from "./Header.jsx";

function LoginPage() {
    const [email, setEmail] = useState('user@email.com');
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
            console.log(data)
            navigate('/user');
        } catch (error) {
            setError(error.message);
            console.error('Login error:', error);
        }
    };

    return (
        <>
            <Header />
            <header className="page-header">
                <img src="/images/logo.png" alt="Logo" />
                <h2>Welcome to my FWoC Project</h2>
            </header>

            <div className="login-section">
                <div>
                    <h2>Login</h2>
                    {error && <p style={{ color: 'red' }}>{error}</p>}
                    <form onSubmit={handleLogin}>
                        <div>
                            <label htmlFor="email">Email:</label>
                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="password">Password:</label>
                            <input
                                type="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <button className="cute-button" type="submit">Login</button>
                    </form>
                </div>
                <h2> Sign Up </h2>
                <p>Not with us yet sign up here</p>
                <Link to="/register">Register here</Link>
            </div>
        </>
    );
}

export default LoginPage;
