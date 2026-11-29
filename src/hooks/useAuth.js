import { useState, useCallback } from 'react';
import { useFetch } from './useFetch';

const API_URL = 'http://localhost:5000/api/auth';

export function useAuth() {
    const { data, loading, error, request } = useFetch();

    const [user, setUser] = useState(null);
    const [token, setToken] = useState(
        () => localStorage.getItem('token'),
    );

    const register = useCallback(
        async (email, password) => {
            return await request(`${API_URL}/register`, {
                method: 'POST',
                body: { email, password },
            });
        },
        [request],
    );

    const login = useCallback(
        async (email, password) => {
            const result = await request(`${API_URL}/login`, {
                method: 'POST',
                body: { email, password },
            });

            localStorage.setItem('token', result.token);
            setToken(result.token);
            setUser(result.user);

            return result.user;
        },
        [request],
    );

    const logout = useCallback(() => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
    }, []);

    const checkAuth = useCallback(async () => {
        const savedToken = localStorage.getItem('token');

        if (!savedToken) {
            setUser(null);
            setToken(null);
            return null;
        }

        try {
            const result = await request(`${API_URL}/me`, {
                method: 'GET',
                headers: {
                    Authorization: `Bearer ${savedToken}`,
                },
            });

            setUser(result.user);
            setToken(savedToken);

            return result.user;
        } catch (err) {
            logout();
            throw err;
        }
    }, [request, logout]);

    return {
        user,
        token,
        data,
        loading,
        error,
        register,
        login,
        logout,
        checkAuth,
    };
}

