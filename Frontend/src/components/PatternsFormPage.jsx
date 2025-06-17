import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getPatternById, updatePattern, addPattern } from '../services/apiService';


function PatternFormPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = Boolean(id);

    const [formData, setFormData] = useState({
        title: '',
        user_id: '', // You might want to fill this based on token/user context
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
        const { name, value } = e.target;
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
            if (formData[key] !== null) {
                form.append(key, formData[key]);
            }
        }

        try {
            const token = localStorage.getItem('token');
            let response;

            if (isEdit) {
                response = await updatePattern(id, form, token);
            } else {
                response = await addPattern(form, token);
            }

            //if (!response.ok) throw new Error('Request failed');

            alert(isEdit ? 'Pattern updated!' : 'Pattern created!');
            navigate('/patterns');
        } catch (err) {
            console.error(err);
            alert('Something went wrong.');
        }
    };

    return (
        <>

            <div className="login-section">
                <h2>{isEdit ? 'Edit Pattern' : 'Create Pattern'}</h2>
                {error && <p style={{ color: 'red' }}>{error}</p>}

                <form onSubmit={handleSubmit}>
                    <input type="text" name="title" value={formData.title} onChange={handleChange} required />
                    <input type="text" name="description" value={formData.description} onChange={handleChange} />
                    <input type="text" name="yarn_used" value={formData.yarn_used} onChange={handleChange} />
                    <textarea name="pattern_text" value={formData.pattern_text} onChange={handleChange} />
                    <input type="file" name="image" accept="image/*" onChange={handleFileChange} />

                    <button className="soft-button" type="submit">{isEdit ? 'Update Pattern' : 'Create Pattern'}</button>
                    <Link className="soft-button" to="/patterns">Back</Link>
                </form>
            </div>
        </>
    );
}

export default PatternFormPage;
