import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";

import TechDetails from "./TechDetails";
import AuthContext from "../../context/authContext";
import { useRating } from "../../hooks/useRating";

vi.mock("../../data/technologies", () => ({
    default: [
        {
            id: 1,
            name: "React",
            slug: "react",
        },
    ],
}));

vi.mock("../../data/techdetails", () => ({
    default: [
        {
            slug: "react",
            name: "React",
            logo: "/react.png",
            shortDescription: "Бібліотека для створення інтерфейсів",

            theory: [
                {
                    title: "Що таке React?",
                    paragraphs: ["React — бібліотека JavaScript."],
                    points: ["Компонентний підхід", "Повторне використання"],
                },
            ],

            usage: ["Створення вебзастосунків"],

            codeExamples: [
                {
                    title: "Приклад компонента",
                    code: "function App() { return <h1>Hello</h1>; }",
                },
            ],

            advantages: ["Швидкість розробки"],
            disadvantages: ["Потрібно вивчати додаткові інструменти"],

            resources: [
                {
                    name: "Офіційна документація",
                    url: "https://react.dev",
                },
            ],

            category: "Frontend",
            language: "JavaScript",
            type: "Library",
            difficulty: "Середня",

            relatedTechnologies: ["JavaScript", "Redux"],
        },
    ],
}));

vi.mock("../../hooks/useRating", () => ({
    useRating: vi.fn(),
}));

vi.mock("../../components/Header/Header", () => ({
    default: () => <header>Header</header>,
}));

vi.mock("../../components/Footer/Footer", () => ({
    default: () => <footer>Footer</footer>,
}));

vi.mock("../../components/Rating/Rating", () => ({
    default: ({ isAuthenticated }) => (
        <div data-testid="rating">
            Rating: {String(isAuthenticated)}
        </div>
    ),
}));

describe("TechDetails", () => {
    beforeEach(() => {
        vi.clearAllMocks();

        useRating.mockReturnValue({
            ratingData: null,
            loading: false,
            submitting: false,
            error: null,
            submitRating: vi.fn(),
        });
    });

    function renderTechDetails(slug = "react", token = "test-token") {
        return render(
            <AuthContext.Provider value={{ token }}>
                <MemoryRouter initialEntries={[`/technologiesdetailes/${slug}`]}>
                    <Routes>
                        <Route
                            path="/technologiesdetailes/:slug"
                            element={<TechDetails />}
                        />
                        <Route
                            path="/technologies"
                            element={<div>Сторінка технологій</div>}
                        />
                    </Routes>
                </MemoryRouter>
            </AuthContext.Provider>
        );
    }

    it("відображає Header, Footer та назву технології", () => {
        renderTechDetails();

        expect(screen.getByText("Header")).toBeInTheDocument();
        expect(screen.getByText("Footer")).toBeInTheDocument();
        expect(screen.getByRole("heading", { name: "React" })).toBeInTheDocument();
    });

    it("відображає логотип та короткий опис технології", () => {
        renderTechDetails();

        expect(screen.getByAltText("React")).toHaveAttribute("src", "/react.png");
        expect(
            screen.getByText("Бібліотека для створення інтерфейсів")
        ).toBeInTheDocument();
    });

    it("відображає теорію та її складові", () => {
        renderTechDetails();

        expect(screen.getByText("Основна теорія")).toBeInTheDocument();
        expect(screen.getByText("1. Що таке React?")).toBeInTheDocument();
        expect(screen.getByText("React — бібліотека JavaScript.")).toBeInTheDocument();
        expect(screen.getByText("Компонентний підхід")).toBeInTheDocument();
    });

    it("відображає використання та приклади коду", () => {
        renderTechDetails();

       expect(screen.getAllByText("Використання").length).toBe(2);
        expect(screen.getByText("Створення вебзастосунків")).toBeInTheDocument();

        expect(screen.getAllByText("Приклади коду").length).toBe(2);
        expect(screen.getByText("Приклад компонента")).toBeInTheDocument();
        expect(
            screen.getByText("function App() { return <h1>Hello</h1>; }")
        ).toBeInTheDocument();
    });

    it("відображає переваги, недоліки та додаткові ресурси", () => {
        renderTechDetails();

        expect(screen.getAllByText("Переваги").length).toBe(2);
        expect(screen.getByText("Швидкість розробки")).toBeInTheDocument();

        expect(screen.getAllByText("Недоліки").length).toBe(2);
        expect(
            screen.getByText("Потрібно вивчати додаткові інструменти")
        ).toBeInTheDocument();

        const resource = screen.getByRole("link", {
            name: "Офіційна документація",
        });

        expect(resource).toHaveAttribute("href", "https://react.dev");
        expect(resource).toHaveAttribute("target", "_blank");
    });

    it("відображає коротку інформацію та супутні технології", () => {
        renderTechDetails();

        expect(screen.getByText("Коротка інформація")).toBeInTheDocument();
        expect(screen.getByText("Frontend")).toBeInTheDocument();
        expect(screen.getAllByText("JavaScript").length).toBe(2);
        expect(screen.getByText("Library")).toBeInTheDocument();
        expect(screen.getByText("Середня")).toBeInTheDocument();

        expect(screen.getByText("Супутні технології")).toBeInTheDocument();
        expect(screen.getByText("Redux")).toBeInTheDocument();
    });

    it("відображає зміст сторінки", () => {
        renderTechDetails();

        expect(screen.getByRole("link", { name: "Теорія" }))
            .toHaveAttribute("href", "#theory");

        expect(screen.getByRole("link", { name: "Використання" }))
            .toHaveAttribute("href", "#usage");

        expect(screen.getByRole("link", { name: "Приклади коду" }))
            .toHaveAttribute("href", "#examples");
    });

    it("передає рейтинг та статус авторизації", () => {
        renderTechDetails();

        expect(screen.getByTestId("rating")).toHaveTextContent(
            "Rating: true"
        );

        expect(useRating).toHaveBeenCalledWith(1, "test-token");
    });

    it("повертає на сторінку технологій після натискання кнопки назад", () => {
        renderTechDetails();

        fireEvent.click(screen.getByRole("button", { name: /Назад/ }));

        expect(screen.getByText("Сторінка технологій")).toBeInTheDocument();
    });

    it("відображає повідомлення, якщо технологію не знайдено", () => {
        renderTechDetails("unknown");

        expect(
            screen.getByRole("heading", { name: "Технологію не знайдено" })
        ).toBeInTheDocument();

        expect(screen.getByText("Header")).toBeInTheDocument();
        expect(screen.getByText("Footer")).toBeInTheDocument();
    });
});
