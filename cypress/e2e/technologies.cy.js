
describe("Сторінка технологій", () => {
    beforeEach(() => {
        cy.visit("/technologies");
    });

    it("відкриває сторінку технологій", () => {
        cy.contains("Technologies").should("be.visible");
        cy.contains("Ознайомтеся з нашою добіркою технологій")
            .should("be.visible");
    });

    it("відображає список технологій", () => {
        cy.get("article.technology-card").should("have.length.greaterThan", 0);

        cy.get("article.technology-card").first().within(() => {
            cy.get("img").should("be.visible");
            cy.get("h2").should("be.visible");
            cy.get("p").should("be.visible");
            cy.contains("Більше").should("be.visible");
        });
    });

    it("відображає всі категорії", () => {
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
            cy.get("ul").contains("button", category)
                .should("be.visible");
        });
    });

    
    it("фільтрує технології за категорією Frontend", () => {
        cy.get("article.technology-card")
            .its("length")
            .then((allCount) => {
                cy.get("ul")
                    .contains("button", "Frontend")
                    .click();

                cy.get("ul")
                    .contains("button", "Frontend")
                    .should(($button) => {
                        expect($button.attr("class"))
                            .to.include("activeCategory");
                    });

                cy.get("ul")
                    .contains("button", "ALL")
                    .should(($button) => {
                        expect($button.attr("class"))
                            .not.to.include("activeCategory");
                    });

                cy.get("article.technology-card")
                    .should(($cards) => {
                        expect($cards.length).to.be.lessThan(allCount);
                        expect($cards.length).to.be.greaterThan(0);
                    });
            });
    });


    it("повертає всі технології після вибору ALL", () => {
        cy.get("ul").contains("button", "Frontend").click();

        cy.get("ul").contains("button", "ALL").click();

        cy.get("article.technology-card")
            .should("have.length.greaterThan", 0);
    });

    it("шукає технологію за її назвою", () => {
        cy.get("article.technology-card h2")
            .first()
            .invoke("text")
            .then((technologyName) => {
                const name = technologyName.trim();

                cy.get('input[placeholder="Знайти технологію..."]')
                    .type(name);

                cy.get("article.technology-card")
                    .should("have.length", 1);

                cy.get("article.technology-card h2")
                    .should("contain.text", name);
            });
    });

    it("показує повідомлення, якщо технологію не знайдено", () => {
        cy.get('input[placeholder="Знайти технологію..."]')
            .type("НесуществующаяТехнология123");

        cy.contains("Технологій не знайдено.")
            .should("be.visible");

        cy.get("article.technology-card").should("not.exist");
    });

    it("переходить до детальної сторінки технології", () => {
        cy.get("article.technology-card")
            .first()
            .contains("a", "Більше")
            .click({ force: true });

        cy.url().should("include", "/technologiesdetailes/");
    });
});
