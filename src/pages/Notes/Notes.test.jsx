import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import Notes from "./Notes";
import { useNotes } from "../../hooks/useNotes";

vi.mock("../../hooks/useNotes", () => ({
    useNotes: vi.fn(),
}));

vi.mock("../../components/Header/Header", () => ({
    default: () => <header>Header</header>,
}));

vi.mock("../../components/Footer/Footer", () => ({
    default: () => <footer>Footer</footer>,
}));

describe("Notes", () => {
    const mockCreateNote = vi.fn();
    const mockUpdateNote = vi.fn();
    const mockDeleteNote = vi.fn();
    const mockSetSelectedNoteId = vi.fn();

    const mockNotes = [
        { id: 1, title: "Перша нотатка", content: "Текст першої нотатки" },
        { id: 2, title: "Друга нотатка", content: "Текст другої нотатки" },
    ];

    beforeEach(() => {
        vi.clearAllMocks();

        useNotes.mockReturnValue({
            notes: mockNotes,
            selectedNote: null,
            selectedNoteId: null,
            setSelectedNoteId: mockSetSelectedNoteId,
            loading: false,
            saving: false,
            error: null,
            createNote: mockCreateNote,
            updateNote: mockUpdateNote,
            deleteNote: mockDeleteNote,
        });
    });

    function renderNotes() {
        return render(
            <MemoryRouter>
                <Routes>
                    <Route path="/" element={<Notes />} />
                    <Route
                        path="/previous"
                        element={<p>Попередня сторінка</p>}
                    />
                </Routes>
            </MemoryRouter>
        );
    }

    it("відображає Header та Footer", () => {
        renderNotes();

        expect(screen.getByText("Header")).toBeInTheDocument();
        expect(screen.getByText("Footer")).toBeInTheDocument();
    });

    it("відображає початковий екран нотаток", () => {
        renderNotes();

        expect(screen.getByRole("heading", { name: "Нотатки" }))
            .toBeInTheDocument();

        expect(
            screen.getByText(/Зберігайте важливу інформацію/)
        ).toBeInTheDocument();
    });

    it("відображає список нотаток", () => {
        renderNotes();

        expect(screen.getByDisplayValue("Перша нотатка"))
            .toBeInTheDocument();

        expect(screen.getByDisplayValue("Друга нотатка"))
            .toBeInTheDocument();
    });

    it("викликає createNote при натисканні кнопки створення", () => {
        renderNotes();

        fireEvent.click(screen.getByRole("button", { name: "+" }));

        expect(mockCreateNote).toHaveBeenCalledTimes(1);
    });

    it("викликає setSelectedNoteId при виборі нотатки", () => {
        renderNotes();

        fireEvent.click(screen.getByDisplayValue("Перша нотатка"));

        expect(mockSetSelectedNoteId).toHaveBeenCalledWith(1);
    });

    it("викликає updateNote при зміні заголовка", () => {
        renderNotes();

        fireEvent.change(screen.getByDisplayValue("Перша нотатка"), {
            target: { value: "Новий заголовок" },
        });

        expect(mockUpdateNote).toHaveBeenCalledWith(1, {
            title: "Новий заголовок",
        });
    });

    it("відображає редактор вибраної нотатки", () => {
        useNotes.mockReturnValue({
            notes: mockNotes,
            selectedNote: mockNotes[0],
            selectedNoteId: 1,
            setSelectedNoteId: mockSetSelectedNoteId,
            loading: false,
            saving: false,
            error: null,
            createNote: mockCreateNote,
            updateNote: mockUpdateNote,
            deleteNote: mockDeleteNote,
        });

        renderNotes();

        expect(
            screen.getByRole("heading", { name: "Перша нотатка" })
        ).toBeInTheDocument();

        expect(
            screen.getByDisplayValue("Текст першої нотатки")
        ).toBeInTheDocument();
    });

    it("викликає updateNote при зміні тексту нотатки", () => {
        useNotes.mockReturnValue({
            notes: mockNotes,
            selectedNote: mockNotes[0],
            selectedNoteId: 1,
            setSelectedNoteId: mockSetSelectedNoteId,
            loading: false,
            saving: false,
            error: null,
            createNote: mockCreateNote,
            updateNote: mockUpdateNote,
            deleteNote: mockDeleteNote,
        });

        renderNotes();

        fireEvent.change(
            screen.getByPlaceholderText("Почніть писати свою нотатку..."),
            { target: { value: "Оновлений текст" } }
        );

        expect(mockUpdateNote).toHaveBeenCalledWith(1, {
            content: "Оновлений текст",
        });
    });

    it("викликає deleteNote при натисканні кнопки видалення", () => {
        renderNotes();

        const deleteButtons = screen.getAllByTitle("Видалити нотатку");

        fireEvent.click(deleteButtons[0]);

        expect(mockDeleteNote).toHaveBeenCalledWith(1);
    });

    it("відображає повідомлення про завантаження", () => {
        useNotes.mockReturnValue({
            notes: [],
            selectedNote: null,
            selectedNoteId: null,
            setSelectedNoteId: mockSetSelectedNoteId,
            loading: true,
            saving: false,
            error: null,
            createNote: mockCreateNote,
            updateNote: mockUpdateNote,
            deleteNote: mockDeleteNote,
        });

        renderNotes();

        expect(screen.getByText("Завантаження...")).toBeInTheDocument();
    });

    it("відображає повідомлення про збереження", () => {
        useNotes.mockReturnValue({
            notes: mockNotes,
            selectedNote: mockNotes[0],
            selectedNoteId: 1,
            setSelectedNoteId: mockSetSelectedNoteId,
            loading: false,
            saving: true,
            error: null,
            createNote: mockCreateNote,
            updateNote: mockUpdateNote,
            deleteNote: mockDeleteNote,
        });

        renderNotes();

        expect(screen.getByText("Збереження...")).toBeInTheDocument();
    });

    it("відображає повідомлення про помилку", () => {
        useNotes.mockReturnValue({
            notes: mockNotes,
            selectedNote: null,
            selectedNoteId: null,
            setSelectedNoteId: mockSetSelectedNoteId,
            loading: false,
            saving: false,
            error: "Не вдалося завантажити нотатки",
            createNote: mockCreateNote,
            updateNote: mockUpdateNote,
            deleteNote: mockDeleteNote,
        });

        renderNotes();

        expect(
            screen.getByText("Не вдалося завантажити нотатки")
        ).toBeInTheDocument();
    });
});
