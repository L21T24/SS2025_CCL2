import React, { useState, useEffect } from "react";
import { Link } from 'react-router-dom';
import * as apiService from "../services/apiService";
import Header from "./Header.jsx";

function PatternsPage() {
    const [patterns, setPatterns] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchPatternsData = async () => {
        setIsLoading(true);
        setError('');

        try {
            const data = await apiService.fetchPatterns();
            console.log("Fetched patterns:", data);
            setPatterns(data);
        } catch (error) {
            setError(error.message);
            console.error('Fetch patterns error:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
         fetchPatternsData();
    }, []);

    const handleDeletePattern = async (patternId) => {
        try {
            await apiService.deletePattern(patternId);
            alert('Pattern deleted successfully.');
            void fetchPatternsData();
        } catch (error) {
            console.error('Delete pattern error:', error);
            alert('Failed to delete pattern.');
        }
    };

    if (isLoading) return <div className="loading-message">Loading Patterns ...</div>;

    if (error) return <div className="error-message">{error}</div>;

    return (
        <>
            <Header />
            <header className="page-header">
                <img src="/images/logo.png" alt="Logo" />
                <h2>Welcome to the Pattern Gallery</h2>
            </header>

            <div className="patterns-page">
                <div className="patterns-header">
                    <h1>Patterns</h1>
                </div>

                <div className="pattern-list-box">

                    <ul className="pattern-list">
                        {patterns.map(pattern => (
                            <li key={pattern.project_id} className="pattern-card">
                                <div className="pattern-info">
                                    <strong>{pattern.title}</strong> — {pattern.description}
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </>
    );
}

export default PatternsPage;
