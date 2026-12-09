describe("Головна сторінка", () => {
    beforeEach(() => {
        cy.visit("/");
    });

    it("відображає головну сторінку", () => {
        cy.get("body").should("be.visible");
    });

    it("відображає головний заголовок", () => {
        cy.contains("h1", "Encyclopedia of Technologies").should("be.visible");
    });

    it("відображає навігацію сайту", () => {
        cy.contains("Головна").should("be.visible");
        cy.contains("Технології").should("be.visible");
    });
    it("відображає популярні категорії", () => {
        cy.contains("h2", "Популярні категорії").should("be.visible");

        cy.contains("Frontend").should("be.visible");
        cy.contains("Backend").should("be.visible");
        cy.contains("Languages").should("be.visible");
        cy.contains("Databases").should("be.visible");
        cy.contains("DevOps").should("be.visible");
    });
    it("відображає рекомендовану технологію React", () => {
        cy.contains("Рекомендована технологія").should("be.visible");

        cy.contains("h3", "React").should("be.visible");

        cy.contains("Frontend library").should("be.visible");

        cy.contains("Більше").should("be.visible");
    });
    it("переходить на сторінку React після натискання Більше", () => {
        cy.contains("a", "Більше")
            .click({ force: true });

        cy.url().should("include", "/technologiesdetailes/react");
    });
});
