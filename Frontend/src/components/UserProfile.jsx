import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPublicUser } from '../services/apiService';

function UserProfilePage() {
    const { id } = useParams();
    const [profileData, setProfileData] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getPublicUserProfile(id);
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

    const { user, patterns } = profileData;

    return (
        <div className="profile-section">
            <h2>{user.username}'s Profile</h2>
            <p><strong>Bio:</strong> {user.bio}</p>
            <p><strong>Favourite Yarn:</strong> {user.favourite_yarn}</p>
            <p><strong>Crochet Level:</strong> {user.crochet_level}</p>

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
