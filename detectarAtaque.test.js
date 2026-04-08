function detectarAtaque(codigo) {

    codigo = codigo.toLowerCase();

    if (codigo.includes("drop")) return "ataque";
    if (codigo.includes("delete")) return "ataque";
    if (codigo.includes("select *")) return "ataque";
    if (codigo.includes("<script>")) return "ataque";

    return "seguro";
}

test("detecta DROP como ataque", () => {

    expect(detectarAtaque("DROP TABLE users")).toBe("ataque");

});

test("detecta DELETE como ataque", () => {

    expect(detectarAtaque("DELETE FROM clientes")).toBe("ataque");

});

test("detecta código seguro", () => {

    expect(detectarAtaque("console.log('oi')")).toBe("seguro");

});