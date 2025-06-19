import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './style.css';

function Header() {
    const [user_id, setUserId] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const storedUserId = localStorage.getItem('user_id');
        if (storedUserId) {
            setUserId(storedUserId);
        } else {
            setUserId(null);
        }
    }, []);

    const handleProtectedLink = (e) => {
        e.preventDefault(); // prevent default link behavior
        if (user_id) {
            navigate('/newPattern');
        } else {
            alert('Please log in to create a project.');
            navigate('/login');
        }
    };

    return (
        <header className="header">
            <Link to="/" className="logo">Hooked On it</Link>
            <nav>
                <ul className="nav-list">
                    <li><Link to="/patterns">Patterns</Link></li>
                    <li>
                        <Link to="/newPattern" onClick={handleProtectedLink}>
                            Add Project
                        </Link>
                    </li>
                    <li>
                        <Link to={user_id ? `/user/${user_id}` : "/login"}>
                            {user_id ? "Profile" : "Login"}
                        </Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
}

export default Header;
