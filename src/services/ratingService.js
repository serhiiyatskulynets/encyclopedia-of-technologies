const API_URL = 'http://localhost:5000/api/rating';

export async function createRating(technologyId, rating, token) {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
            technologyId,
            rating,
        }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Не вдалося оцінити технологію');
    }

    return data;
}

export async function getTechnologyRating(technologyId, token) {
    const headers = {};

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${API_URL}/${technologyId}`, {
        headers,
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Не вдалося отримати оцінку');
    }

    return data;
}

export async function getTopRatedTechnologies() {
    const response = await fetch(`${API_URL}/top`);

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Не вдалося отримати топ технологій');
    }

    return data;
}
