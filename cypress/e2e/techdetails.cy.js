
describe("Сторінка детальної інформації про технологію", () => {
    beforeEach(() => {
        cy.visit("/technologiesdetailes/react");
    });

    it("відкриває сторінку детальної інформації", () => {
        cy.contains("button", "Назад").should("be.visible");
        cy.contains("h1", "React").should("be.visible");
    });

    it("відображає назву та короткий опис технології", () => {
        cy.get("h1").should("contain.text", "React");

        cy.get("#theory")
      .should("be.visible")
      .and("contain.text", "Основна теорія");
    });

    it("відображає основні розділи та приклади коду", () => {
        cy.get("#theory").should("exist");
        cy.get("#usage").should("exist");
        cy.get("#examples").should("exist");
        cy.get("#examples pre code").should("exist").and("not.be.empty");
    });

    it("повертає до списку технологій після натискання кнопки Назад", () => {
        cy.contains("button", "Назад").click();
        cy.url().should("include", "/technologies");
    });
});
