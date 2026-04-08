let pontos = 0;

let perguntaAtual = {
    codigo: "SELECT * FROM users",
    resposta: "ataque"
};

document.getElementById("codigo").innerText = perguntaAtual.codigo;

function responder(tipo) {

    if (tipo === perguntaAtual.resposta) {

        document.getElementById("resultado").innerText = "Correto!";
        pontos += 10;

    } else {

        document.getElementById("resultado").innerText = "Errado!";
    }

    document.getElementById("pontos").innerText = "Pontos: " + pontos;
}

function proximaPergunta() {

    perguntaAtual = {
        codigo: "console.log('Olá mundo')",
        resposta: "seguro"
    };

    document.getElementById("codigo").innerText = perguntaAtual.codigo;
    document.getElementById("resultado").innerText = "";
}