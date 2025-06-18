import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './style.css';

function Header() {
    const [user_id, setUserId] = useState(null);

    useEffect(() => {
        const storedUserId = localStorage.getItem('user_id');
        if (storedUserId) {
            setUserId(storedUserId);
        } else {
            setUserId(null);
        }
    }, []);

    return (
        <header className="header">
            <Link to="/" className="logo">Hooked On it</Link>
            <nav>
                <ul className="nav-list">
                    <li><Link to="/patterns">Patterns</Link></li>
                    <li><Link to="/newPattern">Add Project</Link></li>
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
