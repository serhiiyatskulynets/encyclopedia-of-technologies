const API_URL = 'http://localhost:5000/api/notes';

export async function getNotes(token) {
    const response = await fetch(API_URL, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Не вдалося отримати нотатки');
    }

    return data;
}

export async function createNote(token, title = 'Нова нотатка', content = '') {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, content }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Не вдалося створити нотатку');
    }

    return data;
}

export async function updateNote(id, title, content, token) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, content }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Не вдалося оновити нотатку');
    }

    return data;
}

export async function deleteNote(id, token) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Не вдалося видалити нотатку');
    }

    return data;
}
