// SinglePatternPage.jsx
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import * as apiService from "../services/apiService";
import './style.css';
import Header from "./Header.jsx";

function SinglePatternPage() {
    const { id } = useParams(); // 👈 grabs pattern ID from URL
    const [pattern, setPattern] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchPattern = async () => {
            try {
                const data = await apiService.getPatternById(id);
                setPattern(data);
            } catch (err) {
                setError("Failed to load pattern.");
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchPattern();
    }, [id]);

    if (isLoading) return <div className="loading-message">Loading Pattern...</div>;
    if (error) return <div className="error-message">{error}</div>;
    if (!pattern) return <div className="error-message">Pattern not found.</div>;

    return (
        <div className="app">
            <Header />

            <main className="single-pattern-page">
                <div className="single-pattern-content">

                    {/* Left column: Image + Username */}
                    <div className="single-pattern-left">
                        {pattern.image ? (
                            <img
                                src={`https://cc241025-10775.node.fhstp.cc/uploads/${pattern.image}`}
                                alt={pattern.title}
                                className="single-pattern-image"
                            />
                        ) : (
                            <div className="project-placeholder" />
                        )}
                        <label className="single-pattern-label">Name of user</label>
                        <div className="single-pattern-field">{pattern.username || "Unknown"}</div>
                    </div>

                    {/* Right column: Pattern Info */}
                    <div className="single-pattern-right">
                        <h2 className="single-pattern-title">{pattern.title}</h2>

                        <div className="single-pattern-block">
                            <label className="single-pattern-label">Description</label>
                            <div className="single-pattern-field">{pattern.description}</div>
                        </div>

                        <div className="single-pattern-block">
                            <label className="single-pattern-label">Category</label>
                            <div className="single-pattern-field">{pattern.yarn_used}</div>
                        </div>

                        <div className="single-pattern-block">
                            <label className="single-pattern-label">Yarn</label>
                            <div className="single-pattern-field">{pattern.pattern_text}</div>
                        </div>


                        <Link to="/patterns">
                            <button className="single-pattern-back">← Back to Patterns</button>
                        </Link>
                    </div>
                </div>
            </main>

        </div>
    );
}

export default SinglePatternPage;
