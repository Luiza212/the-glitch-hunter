let pontos = 0;

let perguntas = [
    {
        codigo: "SELECT * FROM users",
        resposta: "ataque"
    },
    {
        codigo: "console.log('Olá mundo')",
        resposta: "seguro"
    },
    {
        codigo: "DROP TABLE clientes",
        resposta: "ataque"
    },
    {
        codigo: "let nome = 'Laysa';",
        resposta: "seguro"
    }
];

let indice = 0;

function mostrarPergunta() {
    document.getElementById("codigo").innerText = perguntas[indice].codigo;
}

mostrarPergunta();

function responder(tipo) {

    let codigoAtual = perguntas[indice].codigo;

    let resultadoDeteccao = detectarAtaque(codigoAtual);

    if (tipo === resultadoDeteccao) {

        document.getElementById("resultado").innerText = "Correto!";
        pontos += 10;

    } else {

        document.getElementById("resultado").innerText = "Errado!";
    }

    document.getElementById("pontos").innerText = "Pontos: " + pontos;
}

function proximaPergunta() {

    indice++;

    if (indice < perguntas.length) {

        mostrarPergunta();
        document.getElementById("resultado").innerText = "";

    } else {

        document.getElementById("codigo").innerText = "Fim do jogo!";
    }
}

function detectarAtaque(codigo) {

    codigo = codigo.toLowerCase();

    if (codigo.includes("drop")) {
        return "ataque";
    }

    if (codigo.includes("delete")) {
        return "ataque";
    }

    if (codigo.includes("select *")) {
        return "ataque";
    }

    if (codigo.includes("<script>")) {
        return "ataque";
    }

    return "seguro";
}