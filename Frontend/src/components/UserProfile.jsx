import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {getPatternsFromUser, getPublicUser} from '../services/apiService';
import Header from "./Header.jsx";

function UserProfilePage() {
    const { id } = useParams();
    const [profileData, setProfileData] = useState(null);
    const [patterns, setPatterns] = useState([]);
    const [error, setError] = useState('');


    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getPublicUser(id);
                const patterns = await getPatternsFromUser(id);
                setPatterns(patterns);
                setProfileData(data);
            } catch (err) {
                setError('Could not load profile');
                console.error(err);
            }
        };

        fetchData();
    }, [id]);

    if (error) return <p>{error}</p>;
    if (!profileData) return <p>Loading...</p>;

    const handleLogout = async () => {
        try {
            await fetch('http://localhost:3000/logout', {
                credentials: 'include'
            });

            localStorage.removeItem('user_id');
            window.location.href = '/'; // reload to trigger updated UI
        } catch (error) {
            console.error("Logout failed", error);
        }
    };





    return (
        <>
            <Header />

            <main className="user-readonly-page">
                <section className="user-readonly-form">
                    <div className="user-readonly-header">
                        <h2>{profileData.username}</h2>
                        <span role="img" aria-label="edit" className="edit-icon"></span>
                    </div>

                    <div className="readonly-grid">
                        <label>Favourite yarn</label>
                        <div className="readonly-field">{profileData.favourite_yarn}</div>

                        <label>Crochet Level</label>
                        <div className="readonly-field">{profileData.crochet_level}</div>

                        <label>Bio</label>
                        <div className="readonly-field bio-block">{profileData.bio}</div>
                    </div>
                </section>

                <section className="user-readonly-projects">
                    <h3>Projects</h3>
                    <hr />
                    <div className="project-gallery">
                        {patterns.length === 0 && <p>No patterns yet.</p>}
                        {patterns.map((pattern) => (
                            <Link
                                to={`/patterns/${pattern.project_id}`}
                                key={pattern.project_id}
                                className="project-thumbnail"
                            >
                                {pattern.image ? (
                                    <img
                                        src={`http://localhost:3000/uploads/${pattern.image}`}
                                        alt={pattern.title}
                                    />
                                ) : (
                                    <div className="project-placeholder" />
                                )}
                            </Link>
                        ))}
                    </div>
                </section>
            </main>
        </>

    );

}

export default UserProfilePage;
