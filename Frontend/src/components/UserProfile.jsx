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

            <Header/>

        <div className="profile-section">
            <h2>{profileData.username}'s Profile</h2>
            <p><strong>Bio:{profileData.bio}</strong> </p>
            <p><strong>Favourite Yarn: {profileData.favourite_yarn}</strong> </p>
            <p><strong>Crochet Level: {profileData.crochet_level}</strong> </p>

            <h3>Projects:</h3>
            <ul>
                 {patterns.length === 0 && <li>No patterns yet.</li>}
                {patterns.map((pattern) => (
                    <li key={pattern.project_id}>
                        <Link to={`/patterns/${pattern.project_id}`}>{pattern.title}</Link>
                    </li>
                ))}


                    <button onClick={handleLogout}>Logout</button>



            </ul>
        </div>
        </>
    );

}

export default UserProfilePage;
