const quantidade = document.querySelector('#quantidade');
const min = document.querySelector('#min');
const max = document.querySelector('#max');
const resultado = document.querySelector('.resultado');
const stats = document.querySelector('.stats');

function sortear() {
    const quantidadeNumeros = parseInt(quantidade.value);
    const numeroMinimo = parseInt(min.value);
    const numeroMaximo = parseInt(max.value);
    const erro = [
        [quantidadeNumeros <= 0, "Quantidade inválida"],
        [numeroMinimo >= numeroMaximo, "Min < Max"],
        [!quantidadeNumeros, "Informe quantidade"],
        [!numeroMinimo, "Informe mínimo"],
        [!numeroMaximo, "Informe máximo"]
    ].find(e => e[0]);

    if (erro) {
        showToast(erro[1]);
        return;
    }
    const numerosSorteados = [];
    for (let i = 0; i < quantidadeNumeros; i++) {
        const numeroAleatorio =
            Math.floor(Math.random() * (numeroMaximo - numeroMinimo + 1)) + numeroMinimo;

        numerosSorteados.push(numeroAleatorio);
    }
    resultado.textContent = numerosSorteados.join(' | ');
    const contagem = {};

    for (let num of numerosSorteados) {
        contagem[num] = (contagem[num] || 0) + 1;
    }

    let textoStats = "";

    for (let chave in contagem) {
        const porcentagemValor =
            (contagem[chave] / numerosSorteados.length) * 100;

        textoStats += `${chave} (${contagem[chave]}x) = ${porcentagemValor.toFixed(1)}%\n`;
    }

    stats.textContent = textoStats;
}

function showToast(msg) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = msg;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}