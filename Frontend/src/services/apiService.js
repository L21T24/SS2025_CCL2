
export const login = async (email, password) => {
    const response = await fetch('http://localhost:3000/login', {
        method: 'POST',
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
    });
    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Login failed');
    }
    const data = await response.json();
    return data;
};

export const fetchPatterns = async () => {
    const response = await fetch('http://localhost:3000/patterns');

    if (!response.ok) {
        const errorData = await response.json();
        const error = new Error(errorData.message || 'Failed to fetch patterns');
        error.status = response.status;
        throw error;
    }

    return await response.json();
};

export const addUser = async (userData) => {
    const response = await fetch('http://localhost:3000/users', {
        method: 'POST',
        credentials: 'include',
        body: userData, // userData is FormData
    });

    if (!response.ok) {
        const errorData = await response.json();
        const error = new Error(errorData.message || 'Failed to create user');
        error.status = response.status;
        throw error;
    }

    return await response.json(); // newly created user
};



export const updateUser = async (id, formData) => {
    const response = await fetch(`http://localhost:3000/user/${id}`, {
        method: 'PUT',
        credentials: 'include',
        body: formData // DO NOT set Content-Type manually
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to update user');
    }

    return await response.json();
};

export const getPublicUser = async (id) => {
    const response = await fetch(`http://localhost:3000/user/${id}`, {
        method: 'GET',
        credentials: 'include',
    });
    if (!response.ok) {
        throw new Error('Failed to fetch user');
    }
    const user = await response.json();
    return user;
};



export const getUserById = async (id, token) => {
    const response = await fetch(`http://localhost:3000/user/${id}`, {
        method: 'GET',
        credentials: 'include',
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    if (!response.ok) {
        throw new Error('Failed to fetch user');
    }
    const user = await response.json();
    return user;
};

export const getPatternsFromUser = async (id, token) => {
    const response = await fetch(`http://localhost:3000/user/patterns/${id}`, {
        method: 'GET',
        credentials: 'include',
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    if (!response.ok) {
        throw new Error('Failed to fetch user');
    }
    const user = await response.json();
    return user;
};



export const addPattern = async (patternData) => {
    const response = await fetch('http://localhost:3000/patterns/new', {
        method: 'POST',
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(patternData),
    });

    if (!response.ok) {
        const errorData = await response.json();
        const error = new Error(errorData.message || 'Failed to create user');
        throw error;
    }

    return await response.json(); // return newly created user
};


export const updatePattern = async (id, patternData, token) => {
    console.log(id, patternData, token, JSON.stringify(patternData))
    const patternDataObject = {};
    patternData.forEach(function (value, key) {
        patternDataObject[key] = value;
    })
    console.log(patternDataObject);
    const response = await fetch(`http://localhost:3000/patterns/${id}`, {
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
    const response = await fetch(`http://localhost:3000/patterns/${id}`, {
        method: 'GET',
        credentials: 'include',
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    if (!response.ok) {
        throw new Error('Failed to fetch user');
    }
    const user = await response.json();
    return user;
};
