
describe("Сторінка авторизації", () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.visit("/login");
  });

  it("відкриває сторінку авторизації", () => {
    cy.contains("h3", "Login").should("be.visible");
    cy.contains("Увійдіть у свій акаунт").should("be.visible");
  });

  it("відображає поля електронної пошти та пароля", () => {
    cy.get('input[type="email"]').should("be.visible");
    cy.get('input[type="password"]').should("be.visible");
    cy.contains("button", "Увійти").should("be.visible");
  });

  it("успішно авторизує користувача", () => {
    cy.env(["email", "password"]).then(({ email, password }) => {
      cy.get('input[type="email"]').type(email);

      cy.get('input[type="password"]')
        .type(password, { log: false });

      cy.contains("button", "Увійти").click();

      cy.url().should("eq", "http://localhost:5173/");
      cy.window().its("localStorage.token").should("be.a", "string").and("not.be.empty");
    });
  });

  it("відображає помилку при неправильних даних", () => {
    cy.get('input[type="email"]').type("wrong@example.com");
    cy.get('input[type="password"]').type("WrongPassword123");

    cy.contains("button", "Увійти").click();

    cy.get("form").should("be.visible");
    cy.get("form").should(
        "contain.text",
        "Неправильний email або пароль"
    );

    cy.url().should("include", "/login");
    });
});
