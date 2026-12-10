import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Technologies from "./Technologies";
import { useTechnologies } from "../../hooks/useTechnologies";

vi.mock("../../hooks/useTechnologies", () => ({
    useTechnologies: vi.fn(),
}));

vi.mock("../../components/Header/Header", () => ({
    default: () => <header>Header</header>,
}));

describe("Technologies", () => {
    const mockSetSelectedCategory = vi.fn();
    const mockSetSearchQuery = vi.fn();

    const mockTechnologies = [
        {
            id: 1,
            name: "React",
            type: "Frontend library",
            description: "Бібліотека для створення інтерфейсів",
            logo: "/react.png",
            slug: "react",
        },
        {
            id: 2,
            name: "Python",
            type: "Programming language",
            description: "Мова програмування",
            logo: "/python.png",
            slug: "python",
        },
    ];

    beforeEach(() => {
        vi.clearAllMocks();

        useTechnologies.mockReturnValue({
            technologies: mockTechnologies,
            selectedCategory: "ALL",
            setSelectedCategory: mockSetSelectedCategory,
            searchQuery: "",
            setSearchQuery: mockSetSearchQuery,
        });
    });

    function renderTechnologies() {
        return render(
            <MemoryRouter>
                <Technologies />
            </MemoryRouter>
        );
    }

    it("відображає Header та заголовок сторінки", () => {
        renderTechnologies();

        expect(screen.getByText("Header")).toBeInTheDocument();
        expect(screen.getByText("Technologies")).toBeInTheDocument();

        expect(
            screen.getByText("Ознайомтеся з нашою добіркою технологій")
        ).toBeInTheDocument();
    });

    it("відображає всі категорії", () => {
        renderTechnologies();

        const categories = [
            "ALL",
            "Frontend",
            "Backend",
            "Languages",
            "DataBase",
            "Devops",
            "Tools",
        ];

        categories.forEach((category) => {
            expect(
                screen.getAllByRole("button", { name: category }).length
            ).toBeGreaterThan(0);
        });
    });

    it("відображає картки технологій", () => {
        renderTechnologies();

        expect(
            screen.getByRole("heading", { name: "React" })
        ).toBeInTheDocument();

        expect(
            screen.getByRole("heading", { name: "Python" })
        ).toBeInTheDocument();

        expect(
            screen.getByText("Бібліотека для створення інтерфейсів")
        ).toBeInTheDocument();
    });

    it("відображає логотипи технологій", () => {
        renderTechnologies();

        expect(screen.getByAltText("React")).toBeInTheDocument();
        expect(screen.getByAltText("Python")).toBeInTheDocument();
    });

    it("дозволяє вводити пошуковий запит", () => {
        renderTechnologies();

        const search = screen.getByPlaceholderText(
            "Знайти технологію..."
        );

        fireEvent.change(search, {
            target: { value: "React" },
        });

        expect(mockSetSearchQuery).toHaveBeenCalledWith("React");
    });

    it("викликає фільтрацію при виборі категорії у списку", () => {
        renderTechnologies();

        const frontendButtons = screen.getAllByRole("button", {
            name: "Frontend",
        });

        fireEvent.click(frontendButtons[0]);

        expect(mockSetSelectedCategory).toHaveBeenCalledWith("Frontend");
    });

    it("викликає фільтрацію при виборі категорії у фільтрах", () => {
        renderTechnologies();

        const backendButtons = screen.getAllByRole("button", {
            name: "Backend",
        });

        fireEvent.click(backendButtons[1]);

        expect(mockSetSelectedCategory).toHaveBeenCalledWith("Backend");
    });

    it("містить посилання на детальні сторінки технологій", () => {
        renderTechnologies();

        const links = screen.getAllByRole("link", { name: /Більше/ });

        expect(links).toHaveLength(2);
        expect(links[0]).toHaveAttribute("href", "/technologiesdetailes/react");
        expect(links[1]).toHaveAttribute("href", "/technologiesdetailes/python");
    });

    it("відображає повідомлення, якщо технологій не знайдено", () => {
        useTechnologies.mockReturnValue({
            technologies: [],
            selectedCategory: "Frontend",
            setSelectedCategory: mockSetSelectedCategory,
            searchQuery: "Unknown",
            setSearchQuery: mockSetSearchQuery,
        });

        renderTechnologies();

        expect(
            screen.getByText("Технологій не знайдено.")
        ).toBeInTheDocument();
    });
});
