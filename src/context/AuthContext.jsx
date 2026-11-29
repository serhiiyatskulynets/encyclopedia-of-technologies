import { useEffect, useState } from 'react';

import AuthContext from './authContext';
import { useAuth } from '../hooks/useAuth';

export function AuthProvider({ children }) {
    const auth = useAuth();
    const [authLoading, setAuthLoading] = useState(true);

    useEffect(() => {
        async function initializeAuth() {
            try {
                await auth.checkAuth();
            } catch {
                // Якщо токен недійсний, користувач залишається неавторизованим
            } finally {
                setAuthLoading(false);
            }
        }

        initializeAuth();
    }, [auth.checkAuth]);

    return (
        <AuthContext.Provider
            value={{
                ...auth,
                loading: authLoading || auth.loading,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

