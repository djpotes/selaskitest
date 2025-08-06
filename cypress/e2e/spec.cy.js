describe("Autenticación y Búsqueda de Embarque", () => {
  it('clicks the link "type"', () => {
    //1. Acceso a la URL:
    cy.visit(
      "https://www.selaski.com/public/reports/shared?token=26b8140da2164226f7d1ab0626547985903b"
    );
    //2. Autenticación con PIN:
    //PIN incorrecto
    cy.autenticacion("5", "5", "6", "2");
    cy.contains(
      "Código incorrecto. Por favor ingresa el código correcto para tener acceso"
    ).should("be.visible");
    //PIN correcto
    cy.autenticacion("5", "5", "6", "9");
    cy.contains("Reporte de Embarques").should("be.visible");
    //3. Filtrado de Embarque:
    cy.get("div.loader", { timeout: 10000 }).should("not.exist");
    const text = "Prueba 1";
    cy.filterByMaestro("Embarque", text);
    //4. Validación de Datos:
    cy.get(
      "app-organism-table-results app-molecule-table-first-element p"
    ).each(($el) => {
      expect($el).to.contain(text);
    });
  });
});
