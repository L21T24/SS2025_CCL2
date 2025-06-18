import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {getPatternsFromUser, getPublicUser} from '../services/apiService';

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



    return (
        <div className="profile-section">
            <h2>{profileData.username}'s Profile</h2>
            <p><strong>Bio:</strong> </p>
            <p><strong>Favourite Yarn:</strong> </p>
            <p><strong>Crochet Level:</strong> </p>

            <h3>Projects:</h3>
            <ul>
                 {patterns.length === 0 && <li>No patterns yet.</li>}
                {patterns.map((pattern) => (
                    <li key={pattern.project_id}>
                        <Link to={`/patterns/${pattern.project_id}`}>{pattern.title}</Link>
                    </li>
                ))}

            </ul>
        </div>
    );
}

export default UserProfilePage;
