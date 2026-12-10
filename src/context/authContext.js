import { createContext, useContext } from 'react';

const authContext = createContext(null);

export function useAuth() {
    return useContext(authContext);
}

export default authContext;