import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './style.css';
import {  } from '../services/apiService';

function Header() {
    const [userId, setUserId] = useState(null);

    useEffect(() => {
        const checkLogin = async () => {
            try {
                const user = await getCurrentUser();
                setUserId(user.id);
            } catch (err) {
                setUserId(null);
            }
        };

        checkLogin();
    }, []);

    return (
        <header className="header">
            <Link to="/" className="logo">Hooked On it</Link>
            <nav>
                <ul className="nav-list">
                    <li><Link to="/patterns">Patterns</Link></li>
                    <li><Link to="/newPattern">Add Project</Link></li>
                    <li>
                        <Link to={userId ? `/users/${userId}` : "/login"}>
                            Profile
                        </Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
}

export default Header;
