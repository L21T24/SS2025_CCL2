import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPatternsFromUser, getPublicUser } from '../services/apiService';
import {deleteUser} from '../services/apiService.js';
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";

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

    const handleDelete = async () => {
        const confirmed = window.confirm("Are you sure you want to delete your account and all your patterns?");
        if (!confirmed) return;

        try {
            await deleteUser(id); // using the imported one
            localStorage.removeItem('user_id');
            window.location.href = '/';
        } catch (err) {
            console.error('Delete failed', err);
            alert('Something went wrong while deleting your account.');
        }
    };



    const handleLogout = async () => {
        try {
            await fetch('https://cc241025-10775.node.fhstp.cc/api/logout', {
                credentials: 'include'
            });
            localStorage.removeItem('user_id');
            localStorage.removeItem('token');
            window.location.href = '/';
        } catch (error) {
            console.error("Logout failed", error);
        }
    };

    if (error) return <p>{error}</p>;
    if (!profileData) return <p>Loading...</p>;

    return (
        <>
            <Header />

            <main className="user-readonly-page">
                <section className="user-readonly-form">
                    <div className="user-readonly-header">
                        <h2>{profileData.username}</h2>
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
                                        src={`https://cc241025-10775.node.fhstp.cc/uploads/${pattern.image}`}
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

            <section className="profile-curve-section">
                <div className="profile-curve-contents">
                    <button className="cute-button" onClick={handleLogout}>Logout</button>
                    <Link to={`/user/${id}/edit`} className="cute-button">Edit Profile</Link>
                    <button className="cute-button" onClick={handleDelete}>Delete User</button>
                </div>

            </section>
            <Footer />
        </>
    );
}

export default UserProfilePage;
