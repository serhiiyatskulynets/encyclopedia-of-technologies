import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import NotFound from "./NotFound";

describe("NotFound", () => {
    it("відображає заголовок помилки 404", () => {
        render(<NotFound />);

        expect(
            screen.getByRole("heading", { name: "404" })
        ).toBeInTheDocument();
    });

    it("відображає повідомлення про відсутність сторінки", () => {
        render(<NotFound />);

        expect(
            screen.getByText("Сторінки не знайдено")
        ).toBeInTheDocument();
    });

    it("відображає пояснювальний текст", () => {
        render(<NotFound />);

        expect(
            screen.getByText(/Можливо, посилання неправильне/i)
        ).toBeInTheDocument();

        expect(
            screen.getByText(/навіть у найкращих системах/i)
        ).toBeInTheDocument();
    });

    it("відображає зображення мема", () => {
        render(<NotFound />);

        expect(
            screen.getByAltText("Зображення мема")
        ).toBeInTheDocument();
    });

    it("відображає посилання на головну сторінку", () => {
        render(<NotFound />);

        const link = screen.getByRole("link", {
            name: /Повернутися на головну/i,
        });

        expect(link).toBeInTheDocument();
        expect(link).toHaveAttribute("href", "/");
    });
});
