import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Header from "./Header";
import { useAuthContext } from "../../hooks/useAuthContext";

vi.mock("../../hooks/useAuthContext", () => ({
    useAuthContext: vi.fn(),
}));

describe("Header", () => {
    it("відображає посилання для неавторизованого користувача", () => {
        useAuthContext.mockReturnValue({
            user: null,
            logout: vi.fn(),
        });

        render(
            <MemoryRouter>
                <Header />
            </MemoryRouter>
        );

        expect(screen.getByText("Головна")).toBeInTheDocument();
        expect(screen.getByText("Технології")).toBeInTheDocument();
        expect(
            screen.getByText("Увійти | Зареєструватися")
        ).toBeInTheDocument();
    });

    it("відображає елементи для авторизованого користувача", () => {
        useAuthContext.mockReturnValue({
            user: { id: 1, email: "test@gmail.com" },
            logout: vi.fn(),
        });

        render(
            <MemoryRouter>
                <Header />
            </MemoryRouter>
        );

        expect(screen.getByAltText("Аватар користувача")).toBeInTheDocument();
        expect(screen.getByAltText("Нотатки")).toBeInTheDocument();
        expect(screen.getByText("Вийти")).toBeInTheDocument();
    });

    it("викликає logout після натискання кнопки Вийти", () => {
        const logoutMock = vi.fn();

        useAuthContext.mockReturnValue({
            user: { id: 1, email: "test@gmail.com" },
            logout: logoutMock,
        });

        render(
            <MemoryRouter>
                <Header />
            </MemoryRouter>
        );

        fireEvent.click(screen.getByText("Вийти"));

        expect(logoutMock).toHaveBeenCalledTimes(1);
    });
});
