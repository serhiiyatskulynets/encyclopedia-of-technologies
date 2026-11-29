import { useState, useCallback } from 'react';

export function useFetch() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const request = useCallback(async (url, options = {}) => {
        setLoading(true);
        setError(null);

        try {
            const response = await fetch(url, {
                ...options,
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers,
                },
                body:
                    options.body && typeof options.body !== 'string'
                        ? JSON.stringify(options.body)
                        : options.body,
            });

            const result =
                response.status === 204 ? null : await response.json();

            if (!response.ok) {
                throw new Error(
                    result?.message || 'Помилка під час запиту до сервера',
                );
            }

            setData(result);
            return result;
        } catch (err) {
            setError(err.message);
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    return { data, loading, error, request };
}