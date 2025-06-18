import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getUserById, updateUser, addUser } from '../services/apiService';
import Header from "./Header.jsx";

function UserFormPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = Boolean(id);

    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        profile_picture: '',
        bio: '',
        images: null,
        favourite_yarn: '',
        crochet_level: '',
        isAdmin: false,
    });

    const [error, setError] = useState('');

    useEffect(() => {
        if (isEdit) {
            const fetchUser = async () => {
                try {
                    const token = localStorage.getItem('token');
                    const user = await getUserById(id);
                    console.log(user);
                    setFormData({
                        username: user.username || '',
                        email: user.email || '',
                        password: '',
                        profile_picture: null,
                        bio: user.bio || '',
                        favourite_yarn: user.favourite_yarn || '',
                        crochet_level: user.crochet_level || '',
                        isAdmin: user.isAdmin || false
                    });
                } catch (err) {
                    setError('Could not load user.');
                    console.error(err);
                }
            };
            fetchUser();
        }
    }, [id, navigate, isEdit]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setFormData(prev => ({
            ...prev,
            profile_picture: file
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const form = new FormData();
        for (const key in formData) {
            if (formData[key] !== null) {
                form.append(key, formData[key]);
            }
        }

        try {
            let response;

            if (isEdit) {
                response = await updateUser(id, form);
                alert('User updated!');
            } else {
                response = await addUser(form);
                alert('User created!');
            }

            navigate('/users');
        } catch (err) {
            console.error(err);
            alert('Something went wrong.');
        }
    };

    return (
        <>
            <Header />
            <div className="signup-section">
                <div className="form-column">
                    <h2>{isEdit ? 'Edit User' : 'Sign Up'}</h2>
                    {error && <p style={{ color: 'red' }}>{error}</p>}

                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <label htmlFor="username">Username</label>
                            <input
                                id="username"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                placeholder=" "
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="email">E-Mail</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder=" "
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="password">Password</label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder=" "
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="favourite_yarn">Favourite yarn</label>
                            <input
                                id="favourite_yarn"
                                name="favourite_yarn"
                                value={formData.favourite_yarn}
                                onChange={handleChange}
                                placeholder=" "
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="crochet_level">Crochet Level</label>
                            <select
                                id="crochet_level"
                                name="crochet_level"
                                value={formData.crochet_level}
                                onChange={handleChange}
                                required
                            >
                                <option value="" disabled>Select your level</option>
                                <option value="beginner">Beginner</option>
                                <option value="intermediate">Intermediate</option>
                                <option value="professional">Professional</option>
                            </select>
                        </div>

                        <div className="input-group">
                            <label htmlFor="bio">Bio</label>
                            <textarea
                                id="bio"
                                name="bio"
                                value={formData.bio}
                                onChange={handleChange}
                                placeholder=" "
                            />
                        </div>
                    </form>
                </div>

                <div className="photo-column">
                    <label htmlFor="profile_picture">Profile Picture</label>
                    <div className="profile-picture-box"></div>
                    <input
                        type="file"
                        name="images"
                        id="profile_picture"
                        accept="image/*"
                        onChange={handleFileChange}
                    />
                    <button className="soft-button" type="submit" onClick={handleSubmit}>
                        {isEdit ? 'Update User' : 'Sign Up'}
                    </button>
                    <Link className="soft-button" to="/users">Back</Link>
                </div>
            </div>
        </>
    );
}

export default UserFormPage;
