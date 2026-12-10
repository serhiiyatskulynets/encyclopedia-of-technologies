import { useState, useEffect, useCallback } from 'react';

import {createRating, getTechnologyRating,} from '../services/ratingService';

export function useRating(technologyId, token) {
    const [ratingData, setRatingData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);

  
    useEffect(() => {
        if (!technologyId) return;

        let ignore = false;

        async function fetchRating() {
            try {
                const data = await getTechnologyRating(technologyId, token);

                if (!ignore) {
                    setRatingData(data);
                    setError(null);
                }   
            } catch (err) {
                if (!ignore) {
                    setError(err.message);
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        }

        fetchRating();

        return () => {
            ignore = true;
        };
    }, [technologyId, token]);

    const loadRating = useCallback(async () => {
        if (!technologyId) return;

        try {
            setLoading(true);

            const data = await getTechnologyRating(technologyId, token);

            setRatingData(data);
            setError(null);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, [technologyId, token]);


    const submitRating = async (rating) => {
        if (!token) {
            setError('Для оцінювання потрібно увійти в акаунт');
            return;
        }

        if (
            ratingData?.userRating !== null &&
            ratingData?.userRating !== undefined
        ) {
            setError('Ви вже оцінювали цю технологію');
            return;
        }

        try {
            setSubmitting(true);
            setError(null);

            await createRating(technologyId, rating, token);

            await loadRating();
        } catch (err) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    };

   return {
  ratingData,
  loading: Boolean(technologyId && token) && loading,
  submitting,
  error,
  submitRating,
  loadRating
};
}
