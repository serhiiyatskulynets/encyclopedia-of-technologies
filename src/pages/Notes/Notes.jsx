import { useNavigate } from "react-router-dom";

import styles from "./Notes.module.css";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import notesIcon from "../../assets/icons/notes.png";
import { useNotes } from "../../hooks/useNotes";

function Notes() {
    const navigate = useNavigate();

    const {
        notes,
        selectedNote,
        selectedNoteId,
        setSelectedNoteId,
        loading,
        saving,
        error,
        createNote,
        updateNote,
        deleteNote,
    } = useNotes();

    return (
        <div className={styles.notespage}>
            <Header />

            <div className={styles.blocknotes}>
                
                <div className={styles.folder}>
                    <p className={styles.back} onClick={() => navigate(-1)} > ← Назад </p>

                    <button type="button" onClick={createNote} className={styles.addbutton}> + </button>

                    <div className={styles.noteslist}>
                        {loading ? (
                            <p>Завантаження...</p>
                        ) : (
                            notes.map((note) => (
                                <div
                                    key={note.id}
                                    className={`${styles.noteitem} ${
                                        selectedNoteId === note.id
                                            ? styles.active
                                            : ""
                                    }`}
                                >
                                    <input
                                        type="text"
                                        value={note.title}
                                        onChange={(event) =>
                                            updateNote(note.id, {
                                                title: event.target.value,
                                            })
                                        }
                                        onClick={() =>
                                            setSelectedNoteId(note.id)
                                        }
                                        placeholder="Назва нотатки"
                                    />

                                    <button
                                        type="button"
                                        className={styles.deletebutton}
                                        onClick={() => deleteNote(note.id)}
                                        title="Видалити нотатку"
                                    >
                                        🗑 
                                    </button>  
                                </div>
                            ))
                        )}
                    </div>
                </div>

                <div className={styles.textnotes}>
                    {!selectedNote ? (
                        <div className={styles.title}>
                            <div className={styles.imgnotes}>
                                <img src={notesIcon} alt="Нотатки" />
                            </div>

                            <div className={styles.titletext}>
                                <h1>Нотатки</h1>
                                <p>
                                    Зберігайте важливу інформацію, ідеї та
                                    корисні посилання.
                                    <br />
                                    Створюйте нотатки, редагуйте та керуйте ними.
                                </p>
                            </div>
                        </div>
                    ) : (
                        <div className={styles.editor}>
                            <h2>{selectedNote.title || "Нова нотатка"}</h2>

                            <textarea
                                value={selectedNote.content || ""}
                                onChange={(event) =>
                                    updateNote(selectedNote.id, {
                                        content: event.target.value,
                                    })
                                }
                                placeholder="Почніть писати свою нотатку..."
                            />

                            <p className={styles.saveinfo}>
                                {saving
                                    ? "Збереження..."
                                    : "Зміни зберігаються автоматично"}
                            </p>
                        </div>
                    )}

                    {error && (
                        <p className={styles.error}>{error}</p>
                    )}
                </div>
            </div>

            <Footer />
        </div>
    );
}

export default Notes;

