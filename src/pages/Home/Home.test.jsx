import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { MemoryRouter } from "react-router-dom";
import Home from "./Home";

const { getTopRatedTechnologies } = vi.hoisted(() => ({
    getTopRatedTechnologies: vi.fn(),
}));

vi.mock("../../services/ratingService", () => ({
    getTopRatedTechnologies,
}));

vi.mock("../../components/Header/Header", () => ({
    default: () => <header>Header</header>,
}));

vi.mock("../../components/Footer/Footer", () => ({
    default: () => <footer>Footer</footer>,
}));

vi.mock("../../data/technologies", () => ({
    default: [
        {
            id: 1,
            logo: "/react-logo.png",
        },
    ],
}));

describe("Home", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    const renderHome = () => {
        return render(
            <MemoryRouter>
                <Home />
            </MemoryRouter>
        );
    };

    it("відображає Header, Footer та головний заголовок", () => {
        getTopRatedTechnologies.mockResolvedValue([]);
        renderHome();

        expect(screen.getByText("Header")).toBeInTheDocument();
        expect(screen.getByText("Footer")).toBeInTheDocument();

        expect(
            screen.getByRole("heading", {
                name: /Encyclopedia of Technologies/i,
            })
        ).toBeInTheDocument();
    });

    it("відображає головну інформацію та статистику", () => {
        getTopRatedTechnologies.mockResolvedValue([]);
        renderHome();

        expect(screen.getByText(/Досліджуй/i)).toBeInTheDocument();
        expect(screen.getByText(/Дізнайтеся про сучасні технології/i)).toBeInTheDocument();

        expect(screen.getAllByText("30+")).toHaveLength(2);
        expect(screen.getByText("6+")).toBeInTheDocument();
        expect(screen.getByText("Прикладів коду")).toBeInTheDocument();
        expect(screen.getByText("Навчальних тем")).toBeInTheDocument();

        expect(screen.getByAltText("Ноутбук")).toBeInTheDocument();
    });

    it("відображає популярні категорії", () => {
        getTopRatedTechnologies.mockResolvedValue([]);
        renderHome();

        expect(screen.getByText("Популярні категорії")).toBeInTheDocument();

        expect(screen.getByText("Frontend")).toBeInTheDocument();
        expect(screen.getByText("Backend")).toBeInTheDocument();
        expect(screen.getByText("Languages")).toBeInTheDocument();
        expect(screen.getByText("Databases")).toBeInTheDocument();
        expect(screen.getByText("DevOps")).toBeInTheDocument();

        expect(screen.getByAltText("Фронтенд")).toBeInTheDocument();
        expect(screen.getByAltText("Бекенд")).toBeInTheDocument();
    });

    it("відображає повідомлення під час завантаження технологій", () => {
        getTopRatedTechnologies.mockReturnValue(new Promise(() => {}));
        renderHome();

        expect(
            screen.getByText("Завантаження популярних технологій...")
        ).toBeInTheDocument();
    });

    it("відображає повідомлення про помилку", async () => {
        getTopRatedTechnologies.mockRejectedValue(
            new Error("Помилка завантаження")
        );

        renderHome();

        expect(
            await screen.findByText("Помилка завантаження")
        ).toBeInTheDocument();
    });

    it("відображає повідомлення, якщо немає оцінених технологій", async () => {
        getTopRatedTechnologies.mockResolvedValue([]);

        renderHome();

        expect(
            await screen.findByText("Поки що немає оцінених технологій.")
        ).toBeInTheDocument();
    });

    it("відображає популярні технології та їхні оцінки", async () => {
        getTopRatedTechnologies.mockResolvedValue([
            {
                id: 1,
                name: "React",
                slug: "react",
                averageRating: 4.5,
                totalRatings: 20,
            },
            {
                id: 2,
                name: "Vue",
                slug: "vue",
                averageRating: 4.2,
                totalRatings: 15,
            },
        ]);

        renderHome();

        expect(await screen.findByText("React")).toBeInTheDocument();
        expect(screen.getByText("Vue")).toBeInTheDocument();

        expect(screen.getByText("4.5")).toBeInTheDocument();
        expect(screen.getByText("4.2")).toBeInTheDocument();

        expect(screen.getByText("оцінок 20")).toBeInTheDocument();
        expect(screen.getByText("оцінок 15")).toBeInTheDocument();

        expect(screen.getByRole("link", { name: /React.*4\.5.*20/i })).toHaveAttribute("href", "/technologiesdetailes/react");
        expect(screen.getByRole("link", { name: /Vue.*4\.2.*15/i })).toHaveAttribute("href", "/technologiesdetailes/vue");
    });

    it("відображає рекомендовану технологію React", () => {
        getTopRatedTechnologies.mockResolvedValue([]);
        renderHome();

        expect(screen.getByText("Рекомендована технологія")).toBeInTheDocument();
        expect(screen.getByRole("heading", { name: "React" })).toBeInTheDocument();
        expect(screen.getByText("Frontend library")).toBeInTheDocument();

        expect(
            screen.getByRole("link", { name: /Більше/i })
        ).toHaveAttribute("href", "/technologiesdetailes/react");

        expect(screen.getByAltText("React-icons")).toBeInTheDocument();
        expect(screen.getByAltText("React код")).toBeInTheDocument();
    });

    it("відображає інформаційні блоки про енциклопедію", () => {
        getTopRatedTechnologies.mockResolvedValue([]);
        renderHome();

        expect(screen.getByText("Чому ця Енциклопедія?")).toBeInTheDocument();

        expect(screen.getByText("Learn")).toBeInTheDocument();
        expect(screen.getByText("Explore")).toBeInTheDocument();
        expect(screen.getByText("Examples")).toBeInTheDocument();
        expect(screen.getByText("Build")).toBeInTheDocument();
    });
});
