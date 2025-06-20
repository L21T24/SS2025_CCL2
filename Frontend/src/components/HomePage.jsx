import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import * as apiService from "../services/apiService";
import './style.css';
import Rule1 from '../assets/Rule1.png';
import Rule2 from '../assets/Rule2.png';
import Rule3 from '../assets/Rule3.png';

function HomePage() {
    const [patterns, setPatterns] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const fetchPatterns = async () => {
            try {
                const data = await apiService.fetchPatterns();

                // Only keep patterns with ID 33 or 34
                const filtered = data.filter(p => p.project_id === 33 || p.project_id === 34);
                setPatterns(filtered);
            } catch (err) {
                console.error("Error fetching patterns:", err);
            }
        };

        fetchPatterns();
    }, []);

    useEffect(() => {
        if (patterns.length < 2) return; // no need to rotate

        const interval = setInterval(() => {
            setCurrentIndex(prev => (prev + 1) % patterns.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [patterns]);

    const currentPattern = patterns[currentIndex];

    return (
        <>
            <Header />

            <div className="homepage-top-section">
                <div className="welcome-note">
                    <h1>Welcome To HookedOnIt!</h1>
                    <p>A cozy space where creativity meets community. Share your crochet masterpieces, discover new patterns, and get inspired by makers from around the world.</p>
                </div>

                {currentPattern && (
                    <div className="homepage-pattern-preview">
                        <Link to={`/patterns/${currentPattern.project_id}`}>
                            <div className="pattern-card">
                                {currentPattern.image ? (
                                    <img
                                        src={`https://cc241025-10775.node.fhstp.cc/uploads/${currentPattern.image}`}
                                        alt={currentPattern.title}
                                        className="project-image"
                                    />
                                ) : (
                                    <div className="project-placeholder" />
                                )}
                            </div>
                        </Link>
                    </div>
                )}
            </div>


            <div className="introduction">
                <div className="left-circle"></div>
                <p>
                    In a world that moves faster every day, we believe in slowing down taking things one stitch at a time.
                    <strong> HookedOnIt</strong> is a space to breathe, to create, and to connect with something real.
                    Here, old traditions meet new ideas, and every loop tells a story.
                    Whether you’re just picking up your first hook or you’ve been crocheting for years, you belong here.
                    This is a place made by makers, for makers.
                    So settle in, get comfy, and let’s get hooked together.
                </p>

                <div className="right-circle"></div>
            </div>

            <div className="rules">
                <div className="rule1">
                    <img src={Rule1} alt="Rule1" />
                    <h3><strong>Be Kind and Respectful</strong></h3>
                    <p> Treat every member with kindness.</p>
                </div>
                <div className="rule2">
                    <img src={Rule2} alt="Rule2" />
                    <h3><strong>Credit Where It’s Due</strong><br /></h3>
                    <p>Always credit original creators when sharing or adapting patterns.</p>
                </div>
                <div className="rule3">
                    <img src={Rule3} alt="Rule3" />
                    <h3><strong>Stay Positive and Supportive</strong><br /></h3>
                    <p>Celebrate creativity!</p>
                </div>
            </div>

            <h3 className="rule-heading">
                <Link to="/rulebook" className="rulelink">
                    Find all rules and guidelines here
                </Link>
            </h3>



            <Footer />
        </>
    );
}

export default HomePage;
