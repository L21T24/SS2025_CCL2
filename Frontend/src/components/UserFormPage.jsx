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

        // If editing, fetch user data
        if (isEdit) {
            const fetchUser = async () => {
                try {
                    const token = localStorage.getItem('token');
                    const user = await getUserById(id); // took token out
                    console.log(user);
                    setFormData({
                        username: user.username || '',
                        email: user.email || '',
                        password: '',
                        profile_picture: null, // reset, do not carry over BLOB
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
            <div className="login-section">
                <h2>{isEdit ? 'Edit User' : 'Create New User'}</h2>
                {error && <p style={{ color: 'red' }}>{error}</p>}

                <form onSubmit={handleSubmit}>
                    <input name="username" value={formData.username} onChange={handleChange} placeholder="Name" required />
                    <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" type="email" required />
                    <input name="bio" value={formData.bio} onChange={handleChange} placeholder="Bio" />
                    <input name="favourite_yarn" value={formData.favourite_yarn} onChange={handleChange} placeholder="Favourite Yarn" />
                    <select name="crochet_level" value={formData.crochet_level} onChange={handleChange} required>
                        <option value="" disabled>Select your level</option>
                        <option value="beginner">Beginner</option>
                        <option value="intermediate">Intermediate</option>
                        <option value="professional">Professional</option> {/* <- not "advanced" */}
                    </select>
                    <input type="file" name="images" accept="image/*" onChange={handleFileChange} />
                    <input name="password" value={formData.password} onChange={handleChange} placeholder="Password" type="password" required />

                    <button className="soft-button" type="submit">{isEdit ? 'Update User' : 'Create User'}</button>
                    <Link className="soft-button" to="/users">Back</Link>
                </form>
            </div>
        </>
    );
}

export default UserFormPage;
