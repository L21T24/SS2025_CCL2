import React from 'react';
import './style.css';

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-left">
                <div className="footer-column">
                    <a href="#">Contact</a>
                    <a href="/Q&APage">Q&A</a>
                    <a href="/rulebook">Rulebook</a>
                </div>
                <div className="footer-column">
                    <a href="/privacypolicy">Privacy Policy</a>
                    <a href="#">About HookedOnIt</a>
                </div>
            </div>
            <div className="footer-column">
                <a href="#">Join Our Community</a>
                <a href="/login">Login</a>
                <a href="register">SignUp</a>
            </div>
        </footer>
    );
}

export default Footer;
