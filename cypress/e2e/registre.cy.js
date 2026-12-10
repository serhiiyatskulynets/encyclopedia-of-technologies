
describe("Сторінка реєстрації", () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.visit("/register");
  });

  it("відкриває сторінку реєстрації", () => {
    cy.contains("h3", "Register").should("be.visible");
    cy.contains("Створіть обліковий запис, щоб продовжити")
      .should("be.visible");
  });

  it("відображає поля електронної пошти та пароля", () => {
    cy.get('input[type="email"]').should("be.visible");
    cy.get('input[type="password"]').should("be.visible");

    cy.contains("button", "Зареєструватися")
      .should("be.visible");
  });

  it("успішно реєструє нового користувача", () => {
    const uniqueEmail = `test${Date.now()}@example.com`;

    cy.get('input[type="email"]').type(uniqueEmail);
    cy.get('input[type="password"]').type("TestPassword123");

    cy.contains("button", "Зареєструватися").click();

    cy.url().should("eq", "http://localhost:5173/");

    cy.window().then((win) => {
      expect(win.localStorage.getItem("token"))
        .to.be.a("string")
        .and.not.be.empty;
    });
  });

  it("відображає помилку при повторній реєстрації email", () => {
    cy.env(["email", "password"]).then(({ email, password }) => {
      cy.get('input[type="email"]').type(email);
      cy.get('input[type="password"]').type(password);

      cy.contains("button", "Зареєструватися").click();

      cy.get("form").should("be.visible");
      cy.get("form").should("contain.text", "email");
      cy.url().should("include", "/register");
    });
  });
});
