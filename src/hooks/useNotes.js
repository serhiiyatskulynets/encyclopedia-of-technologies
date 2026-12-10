import { useState, useEffect, useRef, useCallback } from 'react';
import { useAuth } from '../context/authContext.js';

import {
    getNotes,
    createNote as createNoteRequest,
    updateNote as updateNoteRequest,
    deleteNote as deleteNoteRequest,
} from '../services/notesService';

export function useNotes() {
    const { token } = useAuth();

    const [notes, setNotes] = useState([]);
    const [selectedNoteId, setSelectedNoteId] = useState(null);
    const [loading, setLoading] = useState(Boolean(token));
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    const savedNotes = useRef(new Map());

    const saveTimers = useRef(new Map());

    useEffect(() => {
        if (!token) {
            return;
        }

        let ignore = false;

        async function loadNotes() {
            try {
                setLoading(true);

                const data = await getNotes(token);

                if (!ignore) {
                    savedNotes.current = new Map(
                        data.map((note) => [note.id, {
                            title: note.title,
                            content: note.content || '',
                        }])
                    );

                    setNotes(data);
                    setError('');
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

        loadNotes();

        return () => {
            ignore = true;
        };
    }, [token]);

    const createNote = useCallback(async () => {
        try {
            const newNote = await createNoteRequest(token);

            savedNotes.current.set(newNote.id, {
                title: newNote.title,
                content: newNote.content || '',
            });

            setNotes((prev) => [...prev, newNote]);
            setSelectedNoteId(newNote.id);
            setError('');
        } catch (err) {
            setError(err.message);
        }
    }, [token]);

    const updateNote = useCallback((id, changes) => {
        setNotes((prev) =>
            prev.map((note) =>
                note.id === id
                    ? { ...note, ...changes }
                    : note
            )
        );
    }, []);

    useEffect(() => {
        if (!token || loading) return;

        notes.forEach((note) => {
            const saved = savedNotes.current.get(note.id);

            if (!saved) return;

            const content = note.content || '';

            if (
                saved.title === note.title &&
                saved.content === content
            ) {
                return;
            }

            const previousTimer = saveTimers.current.get(note.id);

            if (previousTimer) {
                clearTimeout(previousTimer);
            }

            const timer = setTimeout(async () => {
                try {
                    setSaving(true);

                    const updatedNote = await updateNoteRequest(
                        note.id,
                        note.title,
                        content,
                        token
                    );

                    savedNotes.current.set(note.id, {
                        title: updatedNote.title,
                        content: updatedNote.content || '',
                    });

                    setError('');
                } catch (err) {
                    setError(err.message);
                } finally {
                    saveTimers.current.delete(note.id);
                    setSaving(false);
                }
            }, 500);

            saveTimers.current.set(note.id, timer);
        });
    }, [notes, token, loading]);

    const deleteNote = useCallback(async (id) => {
        try {
            const timer = saveTimers.current.get(id);

            if (timer) {
                clearTimeout(timer);
                saveTimers.current.delete(id);
            }

            await deleteNoteRequest(id, token);

            savedNotes.current.delete(id);

            setNotes((prev) =>
                prev.filter((note) => note.id !== id)
            );

            setSelectedNoteId((prev) =>
                prev === id ? null : prev
            );

            setError('');
        } catch (err) {
            setError(err.message);
        }
    }, [token]);

    useEffect(() => {
        const timers = saveTimers.current;

        return () => {
            timers.forEach((timer) => {
                clearTimeout(timer);
            });
        };
    }, []);

    const selectedNote = notes.find(
        (note) => note.id === selectedNoteId
    );

    return {
        notes,
        selectedNote,
        selectedNoteId,
        setSelectedNoteId,
        loading: Boolean(token) && loading,
        saving,
        error,
        createNote,
        updateNote,
        deleteNote,
    };
}
