
export const login = async (email, password) => {
    const response = await fetch('http://localhost:3000/login', {
        method: 'POST',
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
