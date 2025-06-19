import React from 'react';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import './style.css';

export default function Rulebook(){
return (
    <>
        <Header />

        <main className="rulebook-page">
            <h2>
                To keep everyone feeling comfortable there are some <br />
                <strong>Ground Rules</strong>
            </h2>

            <ul className="rules-list">
                <li className="rule-item">
                    <img src="/src/assets/placeholder.png" alt="Rule icon" className="rule-image" />
                    <div className="rule-text">
                        <h3>Be Kind and Respectful</h3>
                        <p>Treat every member with kindness. Encouragement and constructive feedback make this space better for everyone.</p>
                    </div>
                </li>

                <li className="rule-item">
                    <img src="/src/assets/placeholder.png" alt="Rule icon" className="rule-image" />
                    <div className="rule-text">
                        <h3>Give Credit Where It’s Due</h3>
                        <p>Always credit original creators when sharing or adapting patterns. We grow stronger by lifting each other up.</p>
                    </div>
                </li>

                <li className="rule-item">
                    <img src="/src/assets/placeholder.png" alt="Rule icon" className="rule-image" />
                    <div className="rule-text">
                        <h3>Share Authentically</h3>
                        <p>Post your own work and be proud of your progress — whether you’re a beginner or a seasoned pro, every stitch tells a story.</p>
                    </div>
                </li>

                <li className="rule-item">
                    <img src="/src/assets/placeholder.png" alt="Rule icon" className="rule-image" />
                    <div className="rule-text">
                        <h3>Stay Positive and Supportive</h3>
                        <p>Celebrate creativity! Constructive advice is welcome, but negativity and harsh criticism are not.</p>
                    </div>
                </li>

                <li className="rule-item">
                    <img src="/src/assets/placeholder.png" alt="Rule icon" className="rule-image" />
                    <div className="rule-text">
                        <h3>Keep It Family-Friendly</h3>
                        <p>Make sure all shared content — text, images, and patterns — is appropriate for all ages.</p>
                    </div>
                </li>

                <li className="rule-item">
                    <img src="/src/assets/placeholder.png" alt="Rule icon" className="rule-image" />
                    <div className="rule-text">
                        <h3>Protect Privacy</h3>
                        <p>Only share personal information you’re comfortable making public. Respect the privacy of others at all times.</p>
                    </div>
                </li>

                <li className="rule-item">
                    <img src="/src/assets/placeholder.png" alt="Rule icon" className="rule-image" />
                    <div className="rule-text">
                        <h3>Tag Projects Thoughtfully</h3>
                        <p>Use clear, helpful tags when uploading projects so others can easily find and appreciate your work.</p>
                    </div>
                </li>

                <li className="rule-item">
                    <img src="/src/assets/placeholder.png" alt="Rule icon" className="rule-image" />
                    <div className="rule-text">
                        <h3>Celebrate Diversity</h3>
                        <p>This is a global, inclusive community — all crafters are welcome regardless of skill level, background, or style.</p>
                    </div>
                </li>
            </ul>
        </main>

        <Footer />
    </>
)};

