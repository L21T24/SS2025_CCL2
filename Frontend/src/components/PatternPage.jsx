import React, { useState, useEffect } from "react";
import { Link } from 'react-router-dom';
import * as apiService from "../services/apiService";
import './style.css';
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
        <div className="app">
            {/* Header */}
            <Header />

            {/* Main Content */}
            <main className="main-content">
                <div className="projects-header">
                    <h2 className="projects-title">Projects</h2>
                    <button className="filter-button">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="4" y1="21" x2="4" y2="14"></line>
                            <line x1="4" y1="10" x2="4" y2="3"></line>
                            <line x1="12" y1="21" x2="12" y2="12"></line>
                            <line x1="12" y1="8" x2="12" y2="3"></line>
                            <line x1="20" y1="21" x2="20" y2="16"></line>
                            <line x1="20" y1="12" x2="20" y2="3"></line>
                            <line x1="1" y1="14" x2="7" y2="14"></line>
                            <line x1="9" y1="8" x2="15" y2="8"></line>
                            <line x1="17" y1="16" x2="23" y2="16"></line>
                        </svg>
                    </button>
                </div>

                {/* Fetched Patterns Grid */}
                <div className="projects-grid">
                    {patterns.map((pattern) => (
                        <Link to={`/patterns/${pattern.project_id}`} key={pattern.project_id} className="project-card-link">
                            <div className="project-card">
                                {pattern.image ? (
                                    <img
                                        src={`https://cc241025-10775.node.fhstp.cc/uploads/${pattern.image}`}
                                        alt={pattern.title}
                                        className="project-image"
                                    />
                                ) : (
                                    <div className="project-placeholder" />
                                )}
                                <div className="project-info">
                                    <strong>{pattern.title}</strong><br />
                                    <span>{pattern.description}</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </main>

            {/* Floating Add Project Button */}
            <Link to="/create">
                <button className="floating-button">
                    <span className="floating-button-text">Add Project</span>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="12" y1="5" x2="12" y2="19"></line>
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                </button>
            </Link>
        </div>
    );
}

export default PatternsPage;
