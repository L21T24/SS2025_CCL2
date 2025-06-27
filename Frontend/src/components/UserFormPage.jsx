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
                navigate(`/users/${id}`); // 👈 redirect to single user page
            } else {
                response = await addUser(form);
                alert('User created!');
                const newUserId = response.id || response._id; // depends on your backend's response
                navigate('/thankyou'); // 👈 or you could use navigate(`/users/${newUserId}`) if you prefer
            }
        } catch (err) {
            console.error(err);
            alert('Something went wrong.');
        }
    };


    return (
        <>
            <Header />

            <div className="login-section">
                <div className="form-container">
                    <h1>{isEdit ? 'Edit User' : 'Sign Up'}</h1>
                    {error && <p style={{ color: 'red' }}>{error}</p>}

                    <form onSubmit={handleSubmit} className="form-flex">
                        <div className="form-content">
                            <div className="form-left">
                                <input
                                    className="styled-input"
                                    id="username"
                                    name="username"
                                    value={formData.username}
                                    onChange={handleChange}
                                    placeholder="Username"
                                    required
                                />

                                <input
                                    className="styled-input"
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="E-Mail"
                                    required
                                />

                                <input
                                    className="styled-input"
                                    id="password"
                                    name="password"
                                    type="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Password"
                                    required
                                />

                                <input
                                    className="styled-input"
                                    id="favourite_yarn"
                                    name="favourite_yarn"
                                    value={formData.favourite_yarn}
                                    onChange={handleChange}
                                    placeholder="Favourite Yarn"
                                />

                                <label htmlFor="crochet_level">Crochet Level</label>
                                <select
                                    className="styled-input"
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


                                <textarea
                                    className="styled-textarea"
                                    id="bio"
                                    name="bio"
                                    value={formData.bio}
                                    onChange={handleChange}
                                    placeholder="Bio"
                                    rows={6}
                                />
                            </div>

                            {/*<div className="form-right">
                                <label htmlFor="profile_picture" className="image-box">
                                    {formData.profile_picture?.name || 'Upload Profile Picture'}
                                </label>
                                <input
                                    id="profile_picture"
                                    type="file"
                                    name="profile_picture"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    style={{ display: 'none' }}
                                />
                            </div>*/}
                        </div>

                        <button className="cute-button" type="submit">
                            {isEdit ? 'Update User' : 'Sign Up'}
                        </button>
                    </form>
                    <div className="register">
                        <h2>Already with us? <br/> </h2>
                        <Link to="/login">Login</Link>
                    </div>
                </div>
            </div>
        </>
    );

}

export default UserFormPage;
