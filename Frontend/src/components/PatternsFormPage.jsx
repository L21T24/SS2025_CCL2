import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getPatternById, updatePattern, addPattern } from '../services/apiService';
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";


function PatternFormPage() {
    const {id} = useParams();
    const navigate = useNavigate();
    const isEdit = Boolean(id);

    const [formData, setFormData] = useState({
        title: '',
        user_id: localStorage.getItem('user_id'), // You might want to fill this based on token/user context
        description: '',
        yarn_used: '',
        pattern_text: '',
        image: null,
    });

    const [error, setError] = useState('');

    useEffect(() => {
        if (isEdit) {
            const fetchPattern = async () => {
                try {
                    const token = localStorage.getItem('token');
                    const pattern = await getPatternById(id, token);
                    console.log(pattern);
                    setFormData(prev => ({
                        ...prev,
                        ...pattern,
                    }));

                } catch (error) {
                    console.error(error);
                    setError('Could not load pattern.');
                }
            };

            fetchPattern();
        }
    }, [id, navigate, isEdit]);

    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setFormData(prev => ({
            ...prev,
            image: file
        }));
    };


    const handleSubmit = async (e) => {
        e.preventDefault();

        const form = new FormData();
        for (const key in formData) {
            if (formData[key] !== null && formData[key] !== undefined) {
                form.append(key, formData[key]);
            }
        }

        try {
            const response = await addPattern(form); // assumes response contains the new pattern's ID
            console.log('Pattern added successfully:', response);

            // Show success message
            const confirmed = window.alert("Pattern created successfully!");

            // Redirect to detail page
            navigate(`/patterns/${response.project_id}`);
        } catch (error) {
            console.error('Error adding pattern:', error);
            alert("Failed to create pattern.");
        }
    };



    return (
        <>
            <Header/>

            <div className="login-section">
                <div className="form-container">
                    <h2>{isEdit ? 'Edit Pattern' : 'View All Patterns'}</h2>
                    {error && <p style={{color: 'red'}}>{error}</p>}

                    <form onSubmit={handleSubmit} className="form-flex">
                        <h3>Create New Pattern</h3>
                        <div className="form-content">
                            <div className="form-left">
                                <input
                                    className="styled-input"
                                    type="text"
                                    name="title"
                                    placeholder="Title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    required
                                />
                                <input
                                    className="styled-input"
                                    type="text"
                                    name="description"
                                    placeholder="Description"
                                    value={formData.description}
                                    onChange={handleChange}
                                />
                                <input
                                    className="styled-input"
                                    type="text"
                                    name="yarn_used"
                                    placeholder="Yarn Used"
                                    value={formData.yarn_used}
                                    onChange={handleChange}
                                />
                                <textarea
                                    className="styled-textarea"
                                    name="pattern_text"
                                    placeholder="Pattern Instructions"
                                    value={formData.pattern_text}
                                    onChange={handleChange}
                                    rows={6}
                                />
                            </div>

                            <div className="form-right">
                                <label htmlFor="image-upload" className="image-box">
                                    {formData.image ? formData.image.name : "Upload Image"}
                                </label>
                                <input
                                    id="image-upload"
                                    type="file"
                                    name="image"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    style={{display: 'none'}}
                                />
                            </div>
                        </div>

                        <button className="cute-button" type="submit">
                            {isEdit ? 'Update Pattern' : 'Create Pattern'}
                        </button>
                        <Link className="cute-button" to="/patterns">Back</Link>
                    </form>

                </div>
            </div>

            <Footer/>
        </>
    );

}
export default PatternFormPage;
