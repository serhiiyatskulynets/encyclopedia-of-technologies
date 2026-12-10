import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Rating from "./Rating";

describe("Rating", () => {
    const defaultProps = {
        ratingData: {
            userRating: 0,
            averageRating: 4.2,
            totalRatings: 10,
        },
        loading: false,
        submitting: false,
        error: null,
        onRate: vi.fn(),
        isAuthenticated: true,
    };

    it("відображає середній рейтинг і кількість оцінок", () => {
        render(<Rating {...defaultProps} />);

        expect(screen.getByText("4.2")).toBeInTheDocument();
        expect(screen.getByText(/оцінок 10/)).toBeInTheDocument();
    });

    it("відображає повідомлення під час завантаження", () => {
        render(
            <Rating {...defaultProps} loading={true} />
        );

        expect(
            screen.getByText("Завантаження рейтингу...")
        ).toBeInTheDocument();
    });

    it("дозволяє авторизованому користувачу поставити оцінку", () => {
        const onRate = vi.fn();

        render(
            <Rating {...defaultProps} onRate={onRate} />
        );

        fireEvent.click(screen.getByLabelText("Оцінити на 5"));

        expect(onRate).toHaveBeenCalledWith(5);
    });

    it("не дозволяє оцінювати неавторизованому користувачу", () => {
        render(
            <Rating {...defaultProps} isAuthenticated={false} />
        );

        expect(
            screen.getByText("Увійдіть в акаунт, щоб оцінити технологію.")
        ).toBeInTheDocument();

        expect(screen.getByLabelText("Оцінити на 5")).toBeDisabled();
    });

    it("не дозволяє повторно оцінювати технологію", () => {
        render(
            <Rating
                {...defaultProps}
                ratingData={{
                    userRating: 4,
                    averageRating: 4.2,
                    totalRatings: 10,
                }}
            />
        );

        expect(screen.getByText("Ви поставили 4 із 5")).toBeInTheDocument();
        expect(screen.getByLabelText("Оцінити на 5")).toBeDisabled();
    });

    it("відображає повідомлення про збереження оцінки", () => {
        render(
            <Rating {...defaultProps} submitting={true} />
        );

        expect(
            screen.getByText("Збереження оцінки...")
        ).toBeInTheDocument();
    });

    it("відображає помилку", () => {
        render(
            <Rating {...defaultProps} error="Помилка збереження оцінки" />
        );

        expect(
            screen.getByText("Помилка збереження оцінки")
        ).toBeInTheDocument();
    });
});
