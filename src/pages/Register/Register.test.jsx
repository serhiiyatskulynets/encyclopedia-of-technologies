import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import Register from "./Register";
import { useAuthContext } from "../../hooks/useAuthContext";

vi.mock("../../hooks/useAuthContext", () => ({
    useAuthContext: vi.fn(),
}));

describe("Register", () => {
    const mockRegister = vi.fn();
    const mockLogin = vi.fn();

    beforeEach(() => {
        vi.clearAllMocks();

        useAuthContext.mockReturnValue({
            register: mockRegister,
            login: mockLogin,
            loading: false,
            error: null,
        });
    });

    function renderRegister() {
        return render(
            <MemoryRouter initialEntries={["/register"]}>
                <Routes>
                    <Route path="/register" element={<Register />} />
                    <Route path="/" element={<p>Головна сторінка</p>} />
                </Routes>
            </MemoryRouter>
        );
    }

    it("відображає форму реєстрації", () => {
        renderRegister();

        expect(screen.getByText("Register")).toBeInTheDocument();
        expect(
            screen.getByText("Створіть обліковий запис, щоб продовжити")
        ).toBeInTheDocument();

        expect(
            screen.getByPlaceholderText("Введіть вашу пошту...")
        ).toBeInTheDocument();

        expect(
            screen.getByPlaceholderText("Введіть пароль...")
        ).toBeInTheDocument();
    });

    it("відображає посилання на авторизацію", () => {
        renderRegister();

        expect(
            screen.getByRole("link", { name: "Увійти" })
        ).toHaveAttribute("href", "/login");
    });

    it("дозволяє вводити електронну пошту та пароль", () => {
        renderRegister();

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

    it("встановлює мінімальну довжину пароля 8 символів", () => {
        renderRegister();

        const password = screen.getByPlaceholderText("Введіть пароль...");

        expect(password).toHaveAttribute("minLength", "8");
    });

    it("викликає register та login з введеними даними", async () => {
        mockRegister.mockResolvedValue();
        mockLogin.mockResolvedValue();

        renderRegister();

        fireEvent.change(
            screen.getByPlaceholderText("Введіть вашу пошту..."),
            { target: { value: "test@gmail.com" } }
        );

        fireEvent.change(
            screen.getByPlaceholderText("Введіть пароль..."),
            { target: { value: "12345678" } }
        );

        fireEvent.click(
            screen.getByRole("button", { name: "Зареєструватися" })
        );

        await waitFor(() => {
            expect(mockRegister).toHaveBeenCalledWith(
                "test@gmail.com",
                "12345678"
            );

            expect(mockLogin).toHaveBeenCalledWith(
                "test@gmail.com",
                "12345678"
            );
        });
    });

    it("перенаправляє на головну після успішної реєстрації", async () => {
        mockRegister.mockResolvedValue();
        mockLogin.mockResolvedValue();

        renderRegister();

        fireEvent.change(
            screen.getByPlaceholderText("Введіть вашу пошту..."),
            { target: { value: "test@gmail.com" } }
        );

        fireEvent.change(
            screen.getByPlaceholderText("Введіть пароль..."),
            { target: { value: "12345678" } }
        );

        fireEvent.click(
            screen.getByRole("button", { name: "Зареєструватися" })
        );

        expect(
            await screen.findByText("Головна сторінка")
        ).toBeInTheDocument();
    });

    it("відображає повідомлення про помилку", () => {
        useAuthContext.mockReturnValue({
            register: mockRegister,
            login: mockLogin,
            loading: false,
            error: "Користувач із такою поштою вже існує",
        });

        renderRegister();

        expect(
            screen.getByText("Користувач із такою поштою вже існує")
        ).toBeInTheDocument();
    });

    it("блокує кнопку під час завантаження", () => {
        useAuthContext.mockReturnValue({
            register: mockRegister,
            login: mockLogin,
            loading: true,
            error: null,
        });

        renderRegister();

        expect(
            screen.getByRole("button", { name: "Реєстрація..." })
        ).toBeDisabled();
    });
});
