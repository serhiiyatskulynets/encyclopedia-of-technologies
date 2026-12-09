
describe("Сторінка нотаток", () => {
  beforeEach(() => {
  cy.visit("/login");

  cy.env(["email", "password"]).then(({ email, password }) => {
    cy.get('input[type="email"]').type(email);

    cy.get('input[type="password"]')
      .type(password, { log: false });

    cy.contains("button", "Увійти").click();

    cy.url().should("eq", "http://localhost:5173/");
    cy.visit("/notes");
  });
});

  it("відкриває сторінку нотаток", () => {
    cy.contains("h1", "Нотатки").should("be.visible");
    cy.contains("Зберігайте важливу інформацію").should("be.visible");
  });

  it("створює нову нотатку", () => {
    cy.contains("button", "+").click();

    cy.get('input[placeholder="Назва нотатки"]')
      .should("exist");

    cy.get('textarea[placeholder="Почніть писати свою нотатку..."]')
      .should("be.visible");
  });

    it("дозволяє редагувати вміст нотатки", () => {
        cy.contains("button", "+").click();

        cy.get('textarea[placeholder="Почніть писати свою нотатку..."]')
        .should("be.visible")
        .type("Тестовий вміст нотатки");

        cy.get("textarea")
        .should("have.value", "Тестовий вміст нотатки");
    });

  
    
it("видаляє створену нотатку", () => {
  cy.get('button[title="Видалити нотатку"]')
    .its("length")
    .then((initialCount) => {
      cy.get("button").contains("+").click();

      cy.get('button[title="Видалити нотатку"]')
        .should("have.length", initialCount + 1)
        .last()
        .click();

      cy.get('button[title="Видалити нотатку"]')
        .should("have.length", initialCount);
    });
});


});
