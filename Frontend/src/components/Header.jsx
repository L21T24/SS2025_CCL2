import React from 'react';
import { Link } from 'react-router-dom';
import './style.css'; // Make sure to import the CSS

function Header() {
    return (
        <header className="header">
            <div className="logo">Hooked On it</div>
            <nav>
                <ul className="nav-list">
                    <li><Link to="/patterns">Patterns</Link></li>
                    <li><Link to="/add-project">Add Project</Link></li>
                    <li><Link to="/login">Profile</Link></li>
                </ul>
            </nav>
        </header>
    );
}

export default Header;

