export const API_BASE = import.meta.env.VITE_API_BASE;

export const login = async (email, password) => {
    const response = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
    });
    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Login failed');
    }
    return await response.json();
};

export const fetchPatterns = async () => {
    const response = await fetch(`${API_BASE}/patterns`);
    if (!response.ok) {
        const errorData = await response.json();
        const error = new Error(errorData.message || 'Failed to fetch patterns');
        error.status = response.status;
        throw error;
    }
    return await response.json();
};

export const deleteUser = async (id) => {
    const response = await fetch(`${API_BASE}/user/${id}`, {
        method: 'DELETE',
        credentials: 'include',
    });
    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to delete user');
    }
};


export const deletePattern = async (id) => {
    const response = await fetch(`${API_BASE}/patterns/${id}`, {
        method: 'DELETE',
        credentials: 'include',
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to delete pattern');
    }
};


export const addUser = async (userData) => {
    const response = await fetch(`${API_BASE}/users`, {
        method: 'POST',
        credentials: 'include',
        body: userData,
    });
    if (!response.ok) {
        const errorData = await response.json();
        const error = new Error(errorData.message || 'Failed to create user');
        error.status = response.status;
        throw error;
    }
    return await response.json();
};


export const updateUser = async (id, formData) => {
    const response = await fetch(`${API_BASE}/user/${id}`, {
        method: 'PUT',
        credentials: 'include',
        body: formData,
    });
    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to update user');
    }
    return await response.json();
};

export const getPublicUser = async (id) => {
    const response = await fetch(`${API_BASE}/user/${id}`, {
        method: 'GET',
        credentials: 'include',
    });
    if (!response.ok) {
        throw new Error('Failed to fetch user');
    }
    return await response.json();
};

export const getUserById = async (id, token) => {
    const response = await fetch(`${API_BASE}/user/${id}`, {
        method: 'GET',
        credentials: 'include',
        headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) {
        throw new Error('Failed to fetch user');
    }
    return await response.json();
};

export const getPatternsFromUser = async (id, token) => {
    const response = await fetch(`${API_BASE}/user/patterns/${id}`, {
        method: 'GET',
        credentials: 'include',
        headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) {
        throw new Error('Failed to fetch user');
    }
    return await response.json();
};

export const addPattern = async (patternData) => {
    const response = await fetch(`${API_BASE}/patterns/new`, {
        method: 'POST',
        credentials: 'include',
        body: patternData,
    });
    if (!response.ok) {
        const errorData = await response.json();
        const error = new Error(errorData.message || 'Failed to create pattern');
        error.status = response.status;
        throw error;
    }
    return await response.json();
};

export const updatePattern = async (id, patternData, token) => {
    const patternDataObject = {};
    patternData.forEach((value, key) => {
        patternDataObject[key] = value;
    });
    const response = await fetch(`${API_BASE}/patterns/${id}`, {
        method: 'PUT',
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(patternDataObject),
    });
    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to update user');
    }
    return await response.json();
};

export const getPatternById = async (id, token) => {
    const response = await fetch(`${API_BASE}/patterns/${id}`, {
        method: 'GET',
        credentials: 'include',
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    if (!response.ok) {
        throw new Error('Failed to fetch pattern');
    }
    return await response.json();
};
