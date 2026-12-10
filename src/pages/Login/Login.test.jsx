import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import Login from "./Login";
import { useAuthContext } from "../../hooks/useAuthContext";

vi.mock("../../hooks/useAuthContext", () => ({
    useAuthContext: vi.fn(),
}));

describe("Login", () => {
    const mockLogin = vi.fn();

    beforeEach(() => {
        vi.clearAllMocks();

        useAuthContext.mockReturnValue({
            login: mockLogin,
            loading: false,
            error: null,
        });
    });

    function renderLogin() {
        return render(
            <MemoryRouter initialEntries={["/login"]}>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/" element={<p>Головна сторінка</p>} />
                </Routes>
            </MemoryRouter>
        );
    }

    it("відображає форму авторизації", () => {
        renderLogin();

        expect(screen.getByText("Login")).toBeInTheDocument();
        expect(
            screen.getByText("Увійдіть у свій акаунт, щоб продовжити")
        ).toBeInTheDocument();

        expect(
            screen.getByPlaceholderText("Введіть вашу пошту...")
        ).toBeInTheDocument();

        expect(
            screen.getByPlaceholderText("Введіть пароль...")
        ).toBeInTheDocument();
    });

    it("відображає посилання на реєстрацію", () => {
        renderLogin();

        expect(
            screen.getByRole("link", { name: /Зареєструватися/ })
        ).toHaveAttribute("href", "/register");
    });

    it("дозволяє вводити електронну пошту та пароль", () => {
        renderLogin();

        const email = screen.getByPlaceholderText("Введіть вашу пошту...");
        const password = screen.getByPlaceholderText("Введіть пароль...");

        fireEvent.change(email, {
            target: { value: "test@gmail.com" },
        });

        fireEvent.change(password, {
            target: { value: "12345678" },
        });

        expect(email).toHaveValue("test@gmail.com");
        expect(password).toHaveValue("12345678");
    });

    it("викликає login з введеними даними", async () => {
        mockLogin.mockResolvedValue();

        renderLogin();

        fireEvent.change(
            screen.getByPlaceholderText("Введіть вашу пошту..."),
            { target: { value: "test@gmail.com" } }
        );

        fireEvent.change(
            screen.getByPlaceholderText("Введіть пароль..."),
            { target: { value: "12345678" } }
        );

        fireEvent.click(screen.getByRole("button", { name: "Увійти" }));

        await waitFor(() => {
            expect(mockLogin).toHaveBeenCalledWith(
                "test@gmail.com",
                "12345678"
            );
        });
    });

    it("перенаправляє на головну сторінку після успішного входу", async () => {
        mockLogin.mockResolvedValue();

        renderLogin();

        fireEvent.change(
            screen.getByPlaceholderText("Введіть вашу пошту..."),
            { target: { value: "test@gmail.com" } }
        );

        fireEvent.change(
            screen.getByPlaceholderText("Введіть пароль..."),
            { target: { value: "12345678" } }
        );

        fireEvent.click(screen.getByRole("button", { name: "Увійти" }));

        expect(
            await screen.findByText("Головна сторінка")
        ).toBeInTheDocument();
    });

    it("відображає повідомлення про помилку", () => {
        useAuthContext.mockReturnValue({
            login: mockLogin,
            loading: false,
            error: "Неправильна пошта або пароль",
        });

        renderLogin();

        expect(
            screen.getByText("Неправильна пошта або пароль")
        ).toBeInTheDocument();
    });

    it("блокує кнопку під час завантаження", () => {
        useAuthContext.mockReturnValue({
            login: mockLogin,
            loading: true,
            error: null,
        });

        renderLogin();

        const button = screen.getByRole("button", { name: "Вхід..." });

        expect(button).toBeDisabled();
    });
});
