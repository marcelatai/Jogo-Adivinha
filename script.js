
// Gera um número aleatório entre 1 e 100
let numeroSecreto = Math.floor(Math.random() * 100) + 1;

// Número máximo de tentativas
let maxTentativas = 10;

// Contador de tentativas
let tentativasRestantes = maxTentativas;

// Controla se o jogo está ativo
let jogoAtivo = true;

// Exibe tentativas iniciais
document.getElementById("tentativas").innerText =
    "Tentativas restantes: " + tentativasRestantes;

function chutar() {

    // Se o jogo acabou, não permite novos palpites
    if (!jogoAtivo) {
        document.getElementById("mensagem").innerText =
            "O jogo acabou. Recarregue a página para jogar novamente.";
        return;
    }

    // Captura e converte o palpite
    let palpite = parseInt(document.getElementById("palpite").value);

    // Validação do palpite
    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        document.getElementById("mensagem").innerText =
            "Digite um número válido entre 1 e 100.";
        return;
    }

    // Loop para controlar as tentativas
    while (tentativasRestantes > 0) {

        if (palpite === numeroSecreto) {
            document.getElementById("mensagem").innerText =
                "Parabéns você acertou!";
            document.getElementById("tentativas").innerText = "";
            jogoAtivo = false; // encerra o jogo
            break;
        }
        else if (palpite < numeroSecreto) {
            tentativasRestantes--;
            document.getElementById("mensagem").innerText =
                "O número secreto é maior.";
        }
        else {
            tentativasRestantes--;
            document.getElementById("mensagem").innerText =
                "O número secreto é menor.";
        }

        // Atualiza tentativas
        document.getElementById("tentativas").innerText =
            "Tentativas restantes: " + tentativasRestantes;

        // Verifica se perdeu
        if (tentativasRestantes === 0) {
            document.getElementById("mensagem").innerText =
                "Você perdeu! O número secreto era " + numeroSecreto;
        }

    break; // Evita loop infinito no clique do botão
    }
}
