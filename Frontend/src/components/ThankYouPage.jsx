import React from 'react';
import { Link } from 'react-router-dom';
import Header from './Header.jsx';

function ThankYouPage() {
    return (
        <>
            <Header />
            <main className="thank-you-section">
                <h2>Thank you for signing up :)</h2>
                <div className="thank-you-buttons">
                    <div className="button-row">
                        <Link className="soft-button" to="/rulebook">Rulebook</Link>
                        <Link className="soft-button" to="/qa">Q&amp;A</Link>
                    </div>
                    <Link className="soft-button" to="/patterns">Patterns</Link>
                    <Link className="soft-button" to="/add-project">Add Project</Link>
                </div>
            </main>
        </>
    );
}

export default ThankYouPage;
