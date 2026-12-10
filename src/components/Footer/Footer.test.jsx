import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Footer from "./Footer";

describe("Footer", () => {
    it("відображає логотип", () => {
        render(<Footer />);

        expect(screen.getByAltText("Логотип")).toBeInTheDocument();
    });

    it("відображає назву та слоган", () => {
        render(<Footer />);

        expect(screen.getByText("Tech")).toBeInTheDocument();

        expect(
            document.querySelector("p[class*='namelogo']")
        ).toHaveTextContent("Tech Encyclopedia");

        expect(
            screen.getByText(/Досліджуй.*Навчайся.*Будуй/i)
        ).toBeInTheDocument();
    });

    it("відображає сторінки", () => {
        render(<Footer />);

        expect(screen.getByText("Головна")).toBeInTheDocument();
        expect(screen.getByText("Технології")).toBeInTheDocument();
    });

    it("відображає категорії технологій", () => {
        render(<Footer />);

        expect(screen.getByText("Frontend")).toBeInTheDocument();
        expect(screen.getByText("Backend")).toBeInTheDocument();
        expect(screen.getByText("DataBase")).toBeInTheDocument();
        expect(screen.getByText("Languages")).toBeInTheDocument();
        expect(screen.getByText("DevOps")).toBeInTheDocument();
        expect(screen.getByText("Tools")).toBeInTheDocument();
    });

    it("відображає соціальні іконки", () => {
        render(<Footer />);

        expect(screen.getByAltText("GitHub")).toBeInTheDocument();
        expect(screen.getByAltText("Face-book")).toBeInTheDocument();
        expect(screen.getByAltText("Instagram")).toBeInTheDocument();
    });

    it("відображає рік авторського права", () => {
        render(<Footer />);

        expect(
            screen.getByText(new RegExp(new Date().getFullYear().toString()))
        ).toBeInTheDocument();
    });
});
