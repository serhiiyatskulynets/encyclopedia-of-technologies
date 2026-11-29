import db from '../config/database.js';

export function getNotes(req, res) {
    try {
        const userId = req.user.userId;

        const notes = db.prepare(`
            SELECT id, title, content, created_at, updated_at
            FROM notes
            WHERE user_id = ?
            ORDER BY updated_at DESC
        `).all(userId);

        return res.json(notes);
    } catch (error) {
        console.error('Get notes error:', error);
        return res.status(500).json({
            message: 'Не вдалося отримати нотатки'
        });
    }
}

export function createNote(req, res) {
    try {
        const userId = req.user.userId;
        const { title, content = '' } = req.body;

        const result = db.prepare(`
            INSERT INTO notes (user_id, title, content)
            VALUES (?, ?, ?)
        `).run(userId, title || 'Нова нотатка', content);

        const note = db.prepare(`
            SELECT id, title, content, created_at, updated_at
            FROM notes
            WHERE id = ? AND user_id = ?
        `).get(Number(result.lastInsertRowid), userId);

        return res.status(201).json(note);
    } catch (error) {
        console.error('Create note error:', error);
        return res.status(500).json({
            message: 'Не вдалося створити нотатку'
        });
    }
}

export function updateNote(req, res) {
    try {
        const userId = req.user.userId;
        const noteId = Number(req.params.id);
        const { title, content } = req.body;

        const result = db.prepare(`
            UPDATE notes
            SET title = ?,
                content = ?,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = ? AND user_id = ?
        `).run(title, content, noteId, userId);

        if (result.changes === 0) {
            return res.status(404).json({
                message: 'Нотатку не знайдено'
            });
        }

        const note = db.prepare(`
            SELECT id, title, content, created_at, updated_at
            FROM notes
            WHERE id = ? AND user_id = ?
        `).get(noteId, userId);

        return res.json(note);
    } catch (error) {
        console.error('Update note error:', error);
        return res.status(500).json({
            message: 'Не вдалося оновити нотатку'
        });
    }
}

export function deleteNote(req, res) {
    try {
        const userId = req.user.userId;
        const noteId = Number(req.params.id);

        const result = db.prepare(`
            DELETE FROM notes
            WHERE id = ? AND user_id = ?
        `).run(noteId, userId);

        if (result.changes === 0) {
            return res.status(404).json({
                message: 'Нотатку не знайдено'
            });
        }

        return res.json({
            message: 'Нотатку видалено'
        });
    } catch (error) {
        console.error('Delete note error:', error);
        return res.status(500).json({
            message: 'Не вдалося видалити нотатку'
        });
    }
}
